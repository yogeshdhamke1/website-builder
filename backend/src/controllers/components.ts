import { Request, Response } from 'express';
import { prisma } from '../index';

export const createComponent = async (req: Request, res: Response) => {
  try {
    const { type, props, styles, position, pageId } = req.body;
    const component = await prisma.component.create({
      data: { type, props, styles, position, pageId }
    });
    res.status(201).json(component);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create component' });
  }
};

export const updateComponent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const component = await prisma.component.update({
      where: { id },
      data: req.body
    });
    res.json(component);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update component' });
  }
};

export const deleteComponent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.component.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete component' });
  }
};

export const reorderComponents = async (req: Request, res: Response) => {
  try {
    const { components } = req.body;
    await Promise.all(
      components.map((comp: any) =>
        prisma.component.update({
          where: { id: comp.id },
          data: { position: comp.position }
        })
      )
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to reorder components' });
  }
};