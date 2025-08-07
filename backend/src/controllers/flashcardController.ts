import { Request, Response } from 'express';
import { pool } from '../config/db';
import { RowDataPacket } from 'mysql2';

// @desc    Get all flashcards
// @route   GET /api/flashcards
// @access  Private
export const getFlashcards = async (req: Request, res: Response) => {
  try {
    // In a real app, you'd likely filter by the user's chosen language
    const [flashcards] = await pool.query<RowDataPacket[]>('SELECT * FROM flashcards ORDER BY RAND() LIMIT 10');
    res.json(flashcards);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get a single flashcard by ID
// @route   GET /api/flashcards/:id
// @access  Private
export const getFlashcardById = async (req: Request, res: Response) => {
  try {
    const [flashcards] = await pool.query<RowDataPacket[]>('SELECT * FROM flashcards WHERE id = ?', [req.params.id]);
    if (flashcards.length > 0) {
      res.json(flashcards[0]);
    } else {
      res.status(404).json({ message: 'Flashcard not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};
