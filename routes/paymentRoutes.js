import express from 'express';
import { createPaymentIntent } from '../controllers/paymentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Note: the webhook route itself is mounted separately in server.js
// because it needs the raw request body for Stripe signature verification.
router.post('/create-payment-intent', protect, createPaymentIntent);

export default router;
