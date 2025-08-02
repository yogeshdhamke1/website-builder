import { Request, Response } from 'express';
import { prisma } from '../index';

export const getWebsites = async (req: Request, res: Response) => {
  try {
    const websites = await prisma.website.findMany({
      include: { pages: { include: { components: true } } }
    });
    res.json(websites);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch websites' });
  }
};

export const createWebsite = async (req: Request, res: Response) => {
  try {
    const { name, slug, description } = req.body;
    const website = await prisma.website.create({
      data: { name, slug, description },
      include: { pages: true }
    });
    res.status(201).json(website);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create website' });
  }
};

export const getWebsite = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const website = await prisma.website.findUnique({
      where: { id },
      include: { pages: { include: { components: true } } }
    });
    if (!website) return res.status(404).json({ error: 'Website not found' });
    res.json(website);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch website' });
  }
};

export const updateWebsite = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const website = await prisma.website.update({
      where: { id },
      data: req.body,
      include: { pages: true }
    });
    res.json(website);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update website' });
  }
};

export const deleteWebsite = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.website.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete website' });
  }
};