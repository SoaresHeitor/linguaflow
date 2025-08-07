import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Flashcard from '../components/Flashcard';

interface IFlashcard {
  id: number;
  word: string;
  translation: string;
  image_url?: string;
  audio_url?: string;
  example_sentence?: string;
}

const FlashcardPage = () => {
    const [flashcards, setFlashcards] = useState<IFlashcard[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchFlashcards = async () => {
            try {
                setLoading(true);
                const { data } = await api.get('/flashcards');
                setFlashcards(data);
            } catch (err) {
                setError('Failed to fetch flashcards.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchFlashcards();
    }, []);

    const handleNext = () => {
        if (flashcards.length > 0) {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % flashcards.length);
        }
    };

    const handlePrev = () => {
        if (flashcards.length > 0) {
            setCurrentIndex((prevIndex) => (prevIndex - 1 + flashcards.length) % flashcards.length);
        }
    };

    if (loading) return <div className="text-center mt-10">Loading flashcards...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
    if (flashcards.length === 0) return <div className="text-center mt-10">No flashcards available.</div>;

    return (
        <div className="flex flex-col items-center">
            <h1 className="text-3xl font-bold mb-6">Flashcards</h1>
            <div className="w-full max-w-2xl">
                <Flashcard flashcard={flashcards[currentIndex]} />
            </div>
            <div className="flex gap-4 mt-6">
                <button onClick={handlePrev} className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
                    Previous
                </button>
                <button onClick={handleNext} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Next
                </button>
            </div>
        </div>
    );
};

export default FlashcardPage;
