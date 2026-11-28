import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import ResponseModel from "@/models/Response";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { q1Answer, noClickCount, q2Answer, letterMessage } = body ?? {};

    if (!q1Answer || !q2Answer) {
      return NextResponse.json(
        {
          success: false,
          message: "ข้อมูลคำตอบไม่ครบถ้วน กรุณาลองใหม่อีกครั้งนะคะ",
        },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const parsedNoCount = Math.max(0, Math.floor(Number(noClickCount) || 0));

    const saved = await ResponseModel.create({
      q1Answer: String(q1Answer).trim(),
      noClickCount: parsedNoCount,
      q2Answer: String(q2Answer).trim(),
      letterMessage: typeof letterMessage === "string" ? letterMessage.trim() : "",
      createdAt: new Date(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "บันทึกข้อความรักเรียบร้อยแล้ว",
        data: {
          id: saved._id,
          createdAt: saved.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error saving love response:", error);
    const errorMessage =
      error instanceof Error
        ? error.message
        : "เกิดข้อผิดพลาดในการเชื่อมต่อฐานข้อมูล";

    return NextResponse.json(
      {
        success: false,
        message: errorMessage,
      },
      { status: 500 }
    );
  }
}
