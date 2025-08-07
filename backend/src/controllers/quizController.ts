import { Request, Response } from 'express';
import { pool } from '../config/db';
import { RowDataPacket } from 'mysql2';

// @desc    Get quiz questions
// @route   GET /api/quizzes
// @access  Private
export const getQuiz = async (req: Request, res: Response) => {
    try {
        // This is a simplified quiz generator.
        // It fetches 5 random flashcards and creates multiple-choice questions.
        const [questions] = await pool.query<RowDataPacket[]>(`
            SELECT
                fc.id as questionId,
                fc.word,
                fc.translation as correctAnswer,
                (SELECT translation FROM flashcards WHERE id <> fc.id ORDER BY RAND() LIMIT 1) as option1,
                (SELECT translation FROM flashcards WHERE id <> fc.id ORDER BY RAND() LIMIT 1) as option2
            FROM flashcards fc
            ORDER BY RAND()
            LIMIT 5
        `);

        res.json(questions);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Submit quiz and get score
// @route   POST /api/quizzes/submit
// @access  Private
export const submitQuiz = async (req: Request, res: Response) => {
    const { answers } = req.body; // Expected format: [{ questionId: 1, answer: "some_translation" }]
    const userId = (req as any).user.id;

    if (!answers || !Array.isArray(answers)) {
        return res.status(400).json({ message: 'Invalid submission format' });
    }

    try {
        let score = 0;
        const questionIds = answers.map(a => a.questionId);

        if (questionIds.length === 0) {
            return res.status(400).json({ message: 'No answers provided' });
        }

        const [correctAnswers] = await pool.query<RowDataPacket[]>(
            'SELECT id, translation FROM flashcards WHERE id IN (?)',
            [questionIds]
        );

        const answerMap = new Map(correctAnswers.map(a => [a.id, a.translation]));

        for (const userAnswer of answers) {
            if (answerMap.get(userAnswer.questionId) === userAnswer.answer) {
                score++;
            }
        }

        const totalQuestions = answers.length;
        const percentage = (score / totalQuestions) * 100;

        // Optional: Save the quiz attempt to the database
        // await pool.query('INSERT INTO quiz_attempts (user_id, score, total) VALUES (?, ?, ?)', [userId, score, totalQuestions]);

        res.json({ score, totalQuestions, percentage });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
