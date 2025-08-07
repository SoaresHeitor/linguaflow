import { Router } from 'express';
import { getUserProgress } from '../controllers/userController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

// @route   GET /api/users/progress
// @desc    Get user's learning progress
// @access  Private
router.route('/progress').get(protect, getUserProgress);

export default router;
