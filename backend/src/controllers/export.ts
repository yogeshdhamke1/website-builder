import { Request, Response } from 'express';
import { prisma } from '../index';

export const exportPageCode = async (req: Request, res: Response) => {
  try {
    const { pageId } = req.params;
    const page = await prisma.page.findUnique({
      where: { id: pageId },
      include: { 
        components: { orderBy: { position: 'asc' } },
        website: true 
      }
    });

    if (!page) {
      return res.status(404).json({ error: 'Page not found' });
    }

    const html = generateHTML(page);
    const css = generateCSS();
    
    res.json({
      html,
      css,
      combined: `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>${page.title}</title>\n  ${page.metaDesc ? `<meta name="description" content="${page.metaDesc}">` : ''}\n  <style>\n${css}\n  </style>\n</head>\n<body>\n${html}\n</body>\n</html>`
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to export page' });
  }
};

const generateHTML = (page: any): string => {
  return page.components.map((comp: any) => {
    switch (comp.type) {
      case 'text':
        return `  <div class="text-component">${comp.props.text || 'Text'}</div>`;
      case 'image':
        return `  <img src="${comp.props.src || ''}" alt="${comp.props.alt || ''}" class="image-component">`;
      case 'button':
        return `  <button class="button-component ${comp.props.variant || 'solid'}">${comp.props.text || 'Button'}</button>`;
      case 'hero':
        return `  <section class="hero-component">
    <h1>${comp.props.title || 'Hero Title'}</h1>
    <p>${comp.props.subtitle || 'Subtitle'}</p>
    <button>${comp.props.buttonText || 'Get Started'}</button>
  </section>`;
      case 'card':
        return `  <div class="card-component">
    <h3>${comp.props.title || 'Card Title'}</h3>
    <p>${comp.props.description || 'Description'}</p>
    <a href="#">${comp.props.linkText || 'Learn More'}</a>
  </div>`;
      case 'container':
        return `  <div class="container-component"></div>`;
      default:
        return '';
    }
  }).join('\n');
};

const generateCSS = (): string => {
  return `    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; }
    .text-component { padding: 1rem; }
    .image-component { width: 100%; height: auto; border-radius: 8px; }
    .button-component { padding: 12px 24px; border: none; border-radius: 8px; font-weight: 500; cursor: pointer; }
    .button-component.solid { background: #3b82f6; color: white; }
    .button-component.outline { background: transparent; color: #3b82f6; border: 2px solid #3b82f6; }
    .hero-component { background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 4rem 2rem; text-align: center; }
    .hero-component h1 { font-size: 2.5rem; margin-bottom: 1rem; }
    .hero-component p { font-size: 1.25rem; margin-bottom: 2rem; }
    .hero-component button { background: white; color: #3b82f6; padding: 12px 32px; border: none; border-radius: 8px; font-weight: 500; }
    .card-component { background: white; border: 1px solid #e5e7eb; border-radius: 8px; padding: 1.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .card-component h3 { font-size: 1.25rem; margin-bottom: 0.5rem; }
    .card-component p { color: #6b7280; margin-bottom: 1rem; }
    .card-component a { color: #3b82f6; text-decoration: none; font-weight: 500; }
    .container-component { min-height: 200px; border: 2px dashed #d1d5db; border-radius: 8px; }
    @media (max-width: 768px) {
      .hero-component { padding: 2rem 1rem; }
      .hero-component h1 { font-size: 2rem; }
    }`;
};