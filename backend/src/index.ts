import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { PrismaClient } from '@prisma/client';
import websiteRoutes from './routes/websites';
import pageRoutes from './routes/pages';
import componentRoutes from './routes/components';
import assetRoutes from './routes/assets';
import exportRoutes from './routes/export';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static('uploads'));

app.use('/api/websites', websiteRoutes);
app.use('/api/pages', pageRoutes);
app.use('/api/components', componentRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/export', exportRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export { prisma };