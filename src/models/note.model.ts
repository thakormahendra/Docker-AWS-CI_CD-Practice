import { Schema, model } from "mongoose";

export interface INote {
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

const noteSchema = new Schema<INote>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    content: { type: String, required: true },
  },
  { timestamps: true, versionKey: false }
);

export const Note = model<INote>("Note", noteSchema);
