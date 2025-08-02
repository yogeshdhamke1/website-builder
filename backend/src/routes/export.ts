import { Router } from 'express';
import { exportPageCode } from '../controllers/export';

const router = Router();

router.get('/page/:pageId', exportPageCode);

export default router;