import React, { useState, useEffect, useMemo } from 'react';
import api from '../services/api';

interface Question {
    questionId: number;
    word: string;
    correctAnswer: string;
    option1: string;
    option2: string;
}

interface Result {
    score: number;
    totalQuestions: number;
    percentage: number;
}

const QuizPage = () => {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({});
    const [result, setResult] = useState<Result | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                setLoading(true);
                const { data } = await api.get('/quizzes');
                setQuestions(data);
            } catch (err) {
                setError('Failed to load quiz. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchQuestions();
    }, []);

    const currentQuestion = questions[currentQuestionIndex];
    const options = useMemo(() => {
        if (!currentQuestion) return [];
        return [currentQuestion.correctAnswer, currentQuestion.option1, currentQuestion.option2].sort(() => Math.random() - 0.5);
    }, [currentQuestion]);


    const handleAnswer = (answer: string) => {
        const newAnswers = { ...userAnswers, [currentQuestion.questionId]: answer };
        setUserAnswers(newAnswers);

        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            handleSubmit(newAnswers);
        }
    };

    const handleSubmit = async (finalAnswers: { [key: number]: string }) => {
        const payload = Object.keys(finalAnswers).map(key => ({
            questionId: parseInt(key),
            answer: finalAnswers[parseInt(key)],
        }));

        try {
            const { data } = await api.post('/quizzes/submit', { answers: payload });
            setResult(data);
        } catch (error) {
            setError('Failed to submit quiz results.');
            console.error('Failed to submit quiz', error);
        }
    };

    if (loading) return <div className="text-center mt-10">Loading Quiz...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
    if (questions.length === 0) return <div className="text-center mt-10">No quiz questions available.</div>;

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-center">Quiz</h1>
            {result ? (
                <div className="text-center bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold">Quiz Complete!</h2>
                    <p className="text-xl mt-4">You scored {result.score} out of {result.totalQuestions}</p>
                    <p className="text-3xl font-bold text-green-500">{result.percentage.toFixed(0)}%</p>
                </div>
            ) : (
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <p className="text-lg mb-4">Question {currentQuestionIndex + 1} of {questions.length}</p>
                    <h2 className="text-2xl font-bold mb-6">What is the translation of "{currentQuestion.word}"?</h2>
                    <div className="grid grid-cols-1 gap-4">
                        {options.map((option, index) => (
                            <button
                                key={index}
                                onClick={() => handleAnswer(option)}
                                className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded text-lg"
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuizPage;
