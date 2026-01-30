
import { Router } from 'express';
import { addAuthor } from '../controllers/authorController';

const router = Router();

router.post('/', addAuthor);

export default router;