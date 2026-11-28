import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILoveResponse extends Document {
  q1Answer: string;
  noClickCount: number;
  q2Answer: string;
  letterMessage: string;
  createdAt: Date;
}

const ResponseSchema = new Schema<ILoveResponse>(
  {
    q1Answer: {
      type: String,
      required: true,
      default: "รัก",
      trim: true,
    },
    noClickCount: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    q2Answer: {
      type: String,
      required: true,
      trim: true,
    },
    letterMessage: {
      type: String,
      default: "",
      trim: true,
      maxlength: 5000,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    versionKey: false,
  }
);

const ResponseModel: Model<ILoveResponse> =
  mongoose.models.Response ||
  mongoose.model<ILoveResponse>("Response", ResponseSchema);

export default ResponseModel;
