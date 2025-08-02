import { Router } from 'express';
import { createComponent, updateComponent, deleteComponent, reorderComponents } from '../controllers/components';

const router = Router();

router.post('/', createComponent);
router.put('/:id', updateComponent);
router.delete('/:id', deleteComponent);
router.post('/reorder', reorderComponents);

export default router;