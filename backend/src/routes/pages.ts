import { Router } from 'express';
import { createPage, updatePage } from '../controllers/pages';

const router = Router();

router.post('/', createPage);
router.put('/:id', updatePage);

export default router;