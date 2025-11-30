import { Notes } from '../models/note.js';
import createHttpError from 'http-errors';
export const getAllNotes = async (req, res, next) => {
  const notes = await Notes.find();
  if (!notes) {
    next(createHttpError(404, 'Note not found'));
    return;
  }
  res.status(200).json(notes);
};

export const getNoteById = async (req, res, next) => {
  const noteId = req.params.noteId;
  const note = await Notes.findById(noteId);
  if (!noteId) {
    next(createHttpError(404, 'Note not found'));
    return;
  }
  res.status(200).json(note);
};
export const createNote = async (req, res) => {
  const note = await Notes.create(req.body);
  res.status(201).json(note);
};
export const deleteNote = async (req, res, next) => {
  const noteId = req.params.noteId;
  const note = await Notes.findOneAndDelete({ _id: noteId });
  if (!noteId) {
    next(createHttpError(404, 'Note not found.'));
    return;
  }
  res.status(200).json(note);
};
export const updateNote = async (req, res, next) => {
  const noteId = req.params.noteId;
  const note = await Notes.findOneAndUpdate({ _id: noteId }, req.body, {
    new: true,
  });
  if (!note) {
    next(createHttpError(404, 'Note not found'));
    return;
  }
  res.status(200).json(note);
};
