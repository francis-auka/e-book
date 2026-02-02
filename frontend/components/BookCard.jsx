import React from 'react';

const BookCard = ({ book, onBuy }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100">
            <div className="h-48 bg-gray-200 flex items-center justify-center relative overflow-hidden">
                {/* Placeholder for cover image */}
                <div className="text-gray-400 text-4xl">📚</div>
                {/* If you have images: <img src={book.cover} alt={book.title} className="w-full h-full object-cover" /> */}
            </div>
            <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2 truncate">{book.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{book.description}</p>
                <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-primary">KES {book.price}</span>
                    <button
                        onClick={() => onBuy(book)}
                        className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors text-sm font-medium"
                    >
                        Buy with M-Pesa
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookCard;
