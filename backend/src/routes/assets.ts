import { Router } from 'express';
import multer from 'multer';
import sharp from 'sharp';
import { prisma } from '../index';
import path from 'path';

const router = Router();

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    
    const { filename, path: filePath, mimetype, size } = req.file;
    const { alt } = req.body;

    if (mimetype.startsWith('image/')) {
      await sharp(filePath)
        .resize(1200, 800, { fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 85 })
        .toFile(filePath.replace(path.extname(filePath), '.jpg'));
    }

    const asset = await prisma.asset.create({
      data: { filename, path: filePath, mimetype, size, alt }
    });

    res.json(asset);
  } catch (error) {
    res.status(500).json({ error: 'Failed to upload file' });
  }
});

export default router;