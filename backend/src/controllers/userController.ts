import { Request, Response } from 'express';
import { pool } from '../config/db';
import { RowDataPacket } from 'mysql2';

// @desc    Get user's learning progress
// @route   GET /api/users/progress
// @access  Private
export const getUserProgress = async (req: Request, res: Response) => {
    const userId = (req as any).user.id;
    try {
        // Example: Get count of flashcards learned
        const [progress] = await pool.query<RowDataPacket[]>(
            'SELECT COUNT(*) as learnedCount FROM user_flashcard_progress WHERE user_id = ? AND status = ?',
            [userId, 'mastered']
        );

        // Example: Get total number of flashcards
        const [total] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as totalCount FROM flashcards');

        const learnedCount = progress[0].learnedCount;
        const totalCount = total[0].totalCount;

        res.json({
            learnedCount,
            totalCount,
            percentage: totalCount > 0 ? (learnedCount / totalCount) * 100 : 0
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
