import React, { useState } from 'react';

interface IFlashcard {
    id: number;
    word: string;
    translation: string;
    image_url?: string;
    audio_url?: string;
    example_sentence?: string;
}

interface FlashcardProps {
    flashcard: IFlashcard;
}

const Flashcard: React.FC<FlashcardProps> = ({ flashcard }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    const playAudio = () => {
        if (flashcard.audio_url) {
            const audio = new Audio(flashcard.audio_url);
            audio.play();
        }
    };

    return (
        <div
            className="w-full h-80 perspective-1000"
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <div
                className={`relative w-full h-full transform-style-preserve-3d transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}
            >
                {/* Front of the card */}
                <div className="absolute w-full h-full backface-hidden bg-white rounded-lg shadow-xl flex flex-col justify-center items-center p-4">
                    {flashcard.image_url && <img src={flashcard.image_url} alt={flashcard.word} className="max-h-40 mb-4 rounded"/>}
                    <h2 className="text-4xl font-bold">{flashcard.word}</h2>
                    <button onClick={playAudio} className="mt-4 text-blue-500">
                        {/* A simple speaker icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M7 4a1 1 0 00-2 0v12a1 1 0 002 0V4zM13 4a1 1 0 00-2 0v12a1 1 0 002 0V4zM10 2a1 1 0 00-1 1v14a1 1 0 002 0V3a1 1 0 00-1-1z" />
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM2 10a8 8 0 1116 0 8 8 0 01-16 0z" clipRule="evenodd" />
                           <path d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM12 4.01V16a1 1 0 001.625.78L16 15.25V4.75L13.625 3.23A1 1 0 0012 4.009z" />
                        </svg>
                    </button>
                </div>

                {/* Back of the card */}
                <div className="absolute w-full h-full backface-hidden bg-blue-100 rounded-lg shadow-xl flex flex-col justify-center items-center p-4 rotate-y-180">
                    <h3 className="text-3xl font-bold">{flashcard.translation}</h3>
                    {flashcard.example_sentence && <p className="mt-4 text-lg italic">"{flashcard.example_sentence}"</p>}
                </div>
            </div>
        </div>
    );
};

export default Flashcard;
