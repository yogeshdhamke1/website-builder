import { Router } from 'express';
import { getWebsites, createWebsite, getWebsite, updateWebsite, deleteWebsite } from '../controllers/websites';

const router = Router();

router.get('/', getWebsites);
router.post('/', createWebsite);
router.get('/:id', getWebsite);
router.put('/:id', updateWebsite);
router.delete('/:id', deleteWebsite);

export default router;