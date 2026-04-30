import mongoose, { Schema, type Model } from "mongoose";

export type AchievementDoc = {
  title: string;
  description?: string;
  date?: string;
  link?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
};

const AchievementSchema = new Schema<AchievementDoc>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    date: { type: String, trim: true },
    link: { type: String, trim: true },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Achievement: Model<AchievementDoc> =
  (mongoose.models.Achievement as Model<AchievementDoc>) ||
  mongoose.model<AchievementDoc>("Achievement", AchievementSchema);
