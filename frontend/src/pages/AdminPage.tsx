import React, { useState } from 'react';
import api from '../services/api';

const AdminPage = () => {
    const [word, setWord] = useState('');
    const [translation, setTranslation] = useState('');
    const [languageId, setLanguageId] = useState('1');
    const [exampleSentence, setExampleSentence] = useState('');

    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState({ message: '', type: '' });

    const handleAddFlashcard = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setFeedback({ message: '', type: '' });

        const newFlashcard = {
            word,
            translation,
            language_id: parseInt(languageId),
            example_sentence: exampleSentence,
        };

        try {
            await api.post('/admin/flashcards', newFlashcard);
            setFeedback({ message: 'Flashcard added successfully!', type: 'success' });
            // Clear form
            setWord('');
            setTranslation('');
            setExampleSentence('');
        } catch (error) {
            setFeedback({ message: 'Failed to add flashcard. Please try again.', type: 'error' });
            console.error('Failed to add flashcard', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4">Add New Flashcard</h2>
                <form onSubmit={handleAddFlashcard}>
                    {feedback.message && (
                        <p className={`mb-4 text-center ${feedback.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                            {feedback.message}
                        </p>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Word"
                            value={word}
                            onChange={(e) => setWord(e.target.value)}
                            className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none"
                            required
                        />
                        <input
                            type="text"
                            placeholder="Translation"
                            value={translation}
                            onChange={(e) => setTranslation(e.target.value)}
                            className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none"
                            required
                        />
                        <select
                            value={languageId}
                            onChange={(e) => setLanguageId(e.target.value)}
                            className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none"
                        >
                            <option value="1">Portuguese</option>
                            <option value="2">Spanish</option>
                        </select>
                         <input
                            type="text"
                            placeholder="Example Sentence (Optional)"
                            value={exampleSentence}
                            onChange={(e) => setExampleSentence(e.target.value)}
                            className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none"
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none disabled:bg-green-300"
                        disabled={loading}
                    >
                        {loading ? 'Adding...' : 'Add Flashcard'}
                    </button>
                </form>
            </div>

            {/* Here you could add tables to list/edit/delete existing flashcards, users, etc. */}
        </div>
    );
};

export default AdminPage;
