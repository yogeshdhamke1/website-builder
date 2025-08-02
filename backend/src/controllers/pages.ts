import { Request, Response } from 'express';
import { prisma } from '../index';

export const createPage = async (req: Request, res: Response) => {
  try {
    const { name, slug, title, metaDesc, websiteId } = req.body;
    const page = await prisma.page.create({
      data: { name, slug, title, metaDesc, websiteId },
      include: { components: true }
    });
    res.status(201).json(page);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create page' });
  }
};

export const updatePage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const page = await prisma.page.update({
      where: { id },
      data: req.body,
      include: { components: true }
    });
    res.json(page);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update page' });
  }
};