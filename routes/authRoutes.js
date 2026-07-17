import express from 'express';
import { body } from 'express-validator';
import { registerUser, loginUser, getMe, updateMe } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js'; // Added .js here!

const router = express.Router();

router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  registerUser
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  loginUser
);

router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);

export default router;