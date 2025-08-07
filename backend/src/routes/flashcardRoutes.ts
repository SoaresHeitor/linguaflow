import { Router } from 'express';
import { getFlashcards, getFlashcardById } from '../controllers/flashcardController';
import { protect } from '../middleware/authMiddleware';

const router = Router();

// @route   GET /api/flashcards
// @desc    Get all flashcards for the logged-in user's language
// @access  Private
router.route('/').get(protect, getFlashcards);

// @route   GET /api/flashcards/:id
// @desc    Get a single flashcard by ID
// @access  Private
router.route('/:id').get(protect, getFlashcardById);

export default router;
