import { addContent, getContentDetail, getContents } from '../controllers/contentController';
import { Router } from 'express';

const router = Router();

// လမ်းကြောင်းများ
router.get('/', getContents);          // GET /api/contents
router.get('/:id', getContentDetail);  // GET /api/contents/:id
router.post('/', addContent);         // POST /api/contents (Admin သုံးရန်)

export default router;