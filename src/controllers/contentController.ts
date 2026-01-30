import { Request, Response } from "express";
import contentService from '../services/contentService';

export const getContents = async (req: Request, res: Response) => {
  try {
    const { categoryId } = req.query;
    const filter = categoryId ? { category: categoryId } : {};
    
    const contents = await contentService.getAllContents(filter);
    res.status(200).json({ success: true, data: contents });
  } catch (error) {
    res.status(500).json({ success: false, message: error as string });
  }
};

export const getContentDetail = async (req: Request, res: Response) => {
  try {
    const content = await contentService.getContentById(req.params.id as string);
    if (!content) return res.status(404).json({ message: "ရှာမတွေ့ပါ" });
    
    res.status(200).json({ success: true, data: content });
  } catch (error) {
    res.status(500).json({ success: false, message: error as string });
  }
};

export const addContent = async (req: Request, res: Response) => {
  try {
    const content = await contentService.createContent(req.body);
    res.status(201).json({ success: true, data: content });
  } catch (error) {
    res.status(400).json({ success: false, message: error as string });
  }
};