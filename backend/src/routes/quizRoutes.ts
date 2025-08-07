import { Router } from 'express';
import { getQuiz, submitQuiz } from '../controllers/quizController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

// @route   GET /api/quizzes
// @desc    Get quiz questions
// @access  Private
router.route('/').get(protect, getQuiz);

// @route   POST /api/quizzes/submit
// @desc    Submit quiz answers and get score
// @access  Private
router.route('/submit').post(protect, submitQuiz);


export default router;
