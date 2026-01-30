import { Request, Response } from 'express';
const Author = require('../models/Author');

export const addAuthor = async (req: Request, res: Response) => {
  try {
    const newAuthor = new Author(req.body);
    const savedAuthor = await newAuthor.save();
    res.status(201).json({ success: true, data: savedAuthor });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};