import { Router } from 'express';
import { protect, protectAdmin } from '../middleware/auth.js';
import { createPaylsip, getPaylsips, getPayslipById } from '../controllers/payslipController.js';

const payslipRouter = Router();

payslipRouter.post("/" , protect, protectAdmin , createPaylsip)
payslipRouter.get("/" , protect , getPaylsips)
payslipRouter.get("/:id" , protect , getPayslipById)

export default payslipRouter;