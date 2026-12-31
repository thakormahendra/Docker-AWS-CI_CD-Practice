import type { Request, Response } from "express";
import { Note, type INote } from "../models/note.model";

// Express 5 forwards rejected promises to the error handler, so no try/catch is needed here.

export async function createNote(req: Request, res: Response) {
  const { title, content } = req.body ?? {};
  const note = await Note.create({ title, content });
  res.status(201).json(note);
}

export async function getNotes(_req: Request, res: Response) {
  const notes = await Note.find().sort({ createdAt: -1 });
  res.json(notes);
}

export async function updateNote(req: Request<{ id: string }>, res: Response) {
  const { title, content } = req.body ?? {};
  const changes: Partial<INote> = {};
  if (title !== undefined) changes.title = title;
  if (content !== undefined) changes.content = content;

  if (Object.keys(changes).length === 0) {
    res.status(400).json({ message: "Provide title or content to update" });
    return;
  }

  const note = await Note.findByIdAndUpdate(
    req.params.id,
    { $set: changes },
    { returnDocument: "after", runValidators: true }
  );
  if (!note) {
    res.status(404).json({ message: "Note not found" });
    return;
  }
  res.json(note);
}

export async function deleteNote(req: Request<{ id: string }>, res: Response) {
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) {
    res.status(404).json({ message: "Note not found" });
    return;
  }
  res.status(204).send();
}
