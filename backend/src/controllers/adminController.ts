import { Request, Response } from 'express';
import { pool } from '../config/db';
import { ResultSetHeader } from 'mysql2';

// @desc    Add a new flashcard
// @route   POST /api/admin/flashcards
// @access  Admin
export const addFlashcard = async (req: Request, res: Response) => {
    const { language_id, word, translation, example_sentence, image_url, audio_url } = req.body;

    if (!language_id || !word || !translation) {
        return res.status(400).json({ message: 'Please provide language, word, and translation' });
    }

    try {
        const [result] = await pool.query<ResultSetHeader>(
            'INSERT INTO flashcards (language_id, word, translation, example_sentence, image_url, audio_url) VALUES (?, ?, ?, ?, ?, ?)',
            [language_id, word, translation, example_sentence, image_url, audio_url]
        );

        if (result.insertId) {
            res.status(201).json({ message: 'Flashcard added successfully', id: result.insertId });
        } else {
            res.status(400).json({ message: 'Failed to add flashcard' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update a flashcard
// @route   PUT /api/admin/flashcards/:id
// @access  Admin
export const updateFlashcard = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { language_id, word, translation, example_sentence, image_url, audio_url } = req.body;

    try {
        const [result] = await pool.query<ResultSetHeader>(
            'UPDATE flashcards SET language_id = ?, word = ?, translation = ?, example_sentence = ?, image_url = ?, audio_url = ? WHERE id = ?',
            [language_id, word, translation, example_sentence, image_url, audio_url, id]
        );

        if (result.affectedRows > 0) {
            res.json({ message: 'Flashcard updated successfully' });
        } else {
            res.status(404).json({ message: 'Flashcard not found or no changes made' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Delete a flashcard
// @route   DELETE /api/admin/flashcards/:id
// @access  Admin
export const deleteFlashcard = async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
        // You might want to delete related progress data as well (ON DELETE CASCADE)
        const [result] = await pool.query<ResultSetHeader>('DELETE FROM flashcards WHERE id = ?', [id]);

        if (result.affectedRows > 0) {
            res.json({ message: 'Flashcard deleted successfully' });
        } else {
            res.status(404).json({ message: 'Flashcard not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
