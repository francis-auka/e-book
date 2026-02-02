"use client";
import React, { useState } from 'react';
import BookCard from '../components/BookCard';
import CheckoutModal from '../components/CheckoutModal';

// Sample Data
const BOOKS = [
    {
        id: '1',
        title: 'The Art of M-Pesa Integration',
        description: 'Master the Daraja API and build robust payment flows.',
        price: 10,
        cover: '/books/cover1.jpg'
    },
    {
        id: '2',
        title: 'Node.js & MongoDB Mastery',
        description: 'Build scalable backends with Express and Mongoose.',
        price: 15,
        cover: '/books/cover2.jpg'
    },
    {
        id: '3',
        title: 'Modern Frontend with Next.js',
        description: 'Create lightning fast React applications.',
        price: 20,
        cover: '/books/cover3.jpg'
    },
    {
        id: '4',
        title: 'System Design Patterns',
        description: 'Architectural patterns for distributed systems.',
        price: 25,
        cover: '/books/cover4.jpg'
    }
];

export default function Home() {
    const [selectedBook, setSelectedBook] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleBuy = (book) => {
        setSelectedBook(book);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedBook(null);
    };

    return (
        <main className="container mx-auto px-4 py-8">
            <header className="mb-12 text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                    Developer E-Books
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Premium resources for developers. Pay instantly with M-Pesa.
                    <br />
                    <span className="text-sm font-semibold text-primary bg-green-50 px-2 py-1 rounded mt-2 inline-block">
                        Sandbox Environment - No Real Money
                    </span>
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {BOOKS.map((book) => (
                    <BookCard key={book.id} book={book} onBuy={handleBuy} />
                ))}
            </div>

            <footer className="mt-16 text-center text-gray-500 text-sm border-t pt-8">
                <p>&copy; {new Date().getFullYear()} E-Book Store Test Project</p>
                <p className="mt-2">Built for M-Pesa API Learning</p>
            </footer>

            {selectedBook && (
                <CheckoutModal
                    book={selectedBook}
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                />
            )}
        </main>
    );
}
