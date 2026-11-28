import dns from "node:dns";
import mongoose from "mongoose";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

/**
 * แก้ปัญหา querySrv ECONNREFUSED บน Windows / Router เน็ตบ้าน
 * ที่บล็อกหรือไม่รองรับการค้นหา DNS SRV ของ mongodb+srv://
 */
function ensureReliableDnsForSrv(uri: string) {
  if (!uri.startsWith("mongodb+srv://")) return;

  try {
    const servers = dns.getServers();
    const isWindows = process.platform === "win32";
    const hasUnreliableLocalDns = servers.every(
      (s) =>
        s === "127.0.0.1" ||
        s === "::1" ||
        s.startsWith("fec0:") ||
        s.startsWith("192.168.")
    );

    if (isWindows || hasUnreliableLocalDns) {
      dns.setServers(["8.8.8.8", "1.1.1.1", "8.8.4.4"]);
    }
  } catch {
    // ข้ามหากสภาพแวดล้อมไม่อนุญาตให้ตั้งค่า DNS
  }
}

export async function connectToDatabase(): Promise<typeof mongoose> {
  const MONGODB_URI = process.env.MONGODB_URI?.trim();

  if (!MONGODB_URI) {
    throw new Error(
      "กรุณาตั้งค่า MONGODB_URI ในไฟล์ .env.local หรือใน Environment Variables บน Vercel"
    );
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    ensureReliableDnsForSrv(MONGODB_URI);

    const opts: mongoose.ConnectOptions = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 10000,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).catch(async (err) => {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes("querySrv") || msg.includes("queryTxt")) {
        dns.setServers(["8.8.8.8", "1.1.1.1", "8.8.4.4"]);
        return mongoose.connect(MONGODB_URI, opts);
      }
      throw err;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
