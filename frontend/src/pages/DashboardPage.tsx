import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

interface Progress {
    learnedCount: number;
    totalCount: number;
    percentage: number;
}

const DashboardPage = () => {
    const [progress, setProgress] = useState<Progress | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProgress = async () => {
            try {
                setLoading(true);
                const { data } = await api.get('/users/progress');
                setProgress(data);
            } catch (err) {
                setError('Failed to load progress data.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProgress();
    }, []);

    return (
        <div className="text-center">
            <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold mb-4">Your Progress</h2>
                    {loading && <p>Loading progress...</p>}
                    {error && <p className="text-red-500">{error}</p>}
                    {progress && (
                        <div>
                            <p>You have mastered {progress.learnedCount} out of {progress.totalCount} words.</p>
                            <div className="w-full bg-gray-200 rounded-full h-4 mt-2">
                                <div className="bg-green-500 h-4 rounded-full" style={{ width: `${progress.percentage}%` }}></div>
                            </div>
                            <p className="font-bold mt-2">{Math.round(progress.percentage)}% Complete</p>
                        </div>
                    )}
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md flex flex-col justify-center items-center">
                    <h2 className="text-2xl font-bold mb-4">Start Learning</h2>
                    <div className="flex gap-4">
                        <Link to="/flashcards" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded">
                            Review Flashcards
                        </Link>
                        <Link to="/quiz" className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded">
                            Take a Quiz
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
