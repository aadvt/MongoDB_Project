import mongoose, { Schema, type Model } from "mongoose";

export type SkillDoc = {
  name: string;
  category?: string;
  level?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
};

const SkillSchema = new Schema<SkillDoc>(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, trim: true },
    level: { type: String, trim: true },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Skill: Model<SkillDoc> =
  (mongoose.models.Skill as Model<SkillDoc>) ||
  mongoose.model<SkillDoc>("Skill", SkillSchema);
