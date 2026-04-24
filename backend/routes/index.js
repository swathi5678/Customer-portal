import { Router } from 'express';
import { login } from '../controllers/authController.js';
import { getDashboard, getFinance, getInvoicePdf, getProfile } from '../controllers/customerController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/login', login);
router.get('/profile', requireAuth, getProfile);
router.get('/dashboard', requireAuth, getDashboard);
router.get('/finance', requireAuth, getFinance);
router.post('/invoice/pdf', requireAuth, getInvoicePdf);

export default router;
