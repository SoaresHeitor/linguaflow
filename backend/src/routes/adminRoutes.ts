import { Router } from 'express';
import { addFlashcard, updateFlashcard, deleteFlashcard } from '../controllers/adminController';
import { protect, admin } from '../middleware/authMiddleware';

const router = Router();

// All routes in this file are protected and for admins only
router.use(protect);
router.use(admin);

// @route   POST /api/admin/flashcards
// @desc    Add a new flashcard
// @access  Admin
router.route('/flashcards').post(addFlashcard);

// @route   PUT /api/admin/flashcards/:id
// @desc    Update a flashcard
// @access  Admin
// @route   DELETE /api/admin/flashcards/:id
// @desc    Delete a flashcard
// @access  Admin
router.route('/flashcards/:id').put(updateFlashcard).delete(deleteFlashcard);

export default router;
