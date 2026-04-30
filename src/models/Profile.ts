import mongoose, { Schema, type Model } from "mongoose";

export type ProfileSocial = {
  website?: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
};

export type ProfileDoc = {
  name: string;
  headline: string;
  bio: string;
  location?: string;
  email?: string;
  avatarUrl?: string;
  social?: ProfileSocial;
  createdAt: Date;
  updatedAt: Date;
};

const ProfileSchema = new Schema<ProfileDoc>(
  {
    name: { type: String, required: true, trim: true },
    headline: { type: String, required: true, trim: true },
    bio: { type: String, required: true, trim: true },
    location: { type: String, trim: true },
    email: { type: String, trim: true },
    avatarUrl: { type: String, trim: true },
    social: {
      website: { type: String, trim: true },
      github: { type: String, trim: true },
      linkedin: { type: String, trim: true },
      twitter: { type: String, trim: true },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Profile: Model<ProfileDoc> =
  (mongoose.models.Profile as Model<ProfileDoc>) ||
  mongoose.model<ProfileDoc>("Profile", ProfileSchema);
