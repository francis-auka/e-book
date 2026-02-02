"use client";
import React, { useState, useEffect, useRef } from 'react';

const CheckoutModal = ({ book, isOpen, onClose }) => {
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState('input'); // input, processing, success, failed
    const [message, setMessage] = useState('');
    const [orderId, setOrderId] = useState(null);
    const pollTimer = useRef(null);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    useEffect(() => {
        return () => {
            if (pollTimer.current) clearInterval(pollTimer.current);
        };
    }, []);

    const handlePay = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus('processing');
        setMessage('Initiating STK Push on your phone...');

        try {
            const res = await fetch(`${API_URL}/pay`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    phone,
                    email,
                    amount: book.price,
                    bookId: book.id,
                    bookTitle: book.title
                }),
            });

            const data = await res.json();

            if (res.ok) {
                setOrderId(data.orderId);
                setMessage('Please enter your M-Pesa PIN on your phone to complete the payment.');
                startPolling(data.orderId);
            } else {
                setStatus('failed');
                setMessage(data.message || 'Failed to initiate payment.');
                setLoading(false);
            }
        } catch (error) {
            console.error(error);
            setStatus('failed');
            setMessage('Network error. Please try again.');
            setLoading(false);
        }
    };

    const startPolling = (currentOrderId) => {
        pollTimer.current = setInterval(async () => {
            try {
                const res = await fetch(`${API_URL}/payment-status/${currentOrderId}`);
                if (res.ok) {
                    const data = await res.json();
                    if (data.status === 'completed') {
                        clearInterval(pollTimer.current);
                        setStatus('success');
                        setLoading(false);
                    } else if (data.status === 'failed') {
                        clearInterval(pollTimer.current);
                        setStatus('failed');
                        setMessage('Payment failed or was cancelled.');
                        setLoading(false);
                    }
                }
            } catch (error) {
                console.error('Polling error', error);
            }
        }, 3000); // Poll every 3 seconds
    };

    const handleClose = () => {
        if (pollTimer.current) clearInterval(pollTimer.current);
        setStatus('input');
        setPhone('');
        setEmail('');
        setLoading(false);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative">
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                >
                    ✕
                </button>

                <h2 className="text-2xl font-bold mb-4 text-gray-800">Checkout</h2>
                <div className="mb-6 bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-600 font-medium">{book.title}</p>
                    <p className="text-2xl font-bold text-primary mt-1">KES {book.price}</p>
                </div>

                {status === 'input' && (
                    <form onSubmit={handlePay} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">M-Pesa Number</label>
                            <input
                                type="tel"
                                placeholder="0712345678"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
                            <input
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-white py-3 rounded-lg font-semibold text-lg hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-200"
                        >
                            {loading ? 'Processing...' : `Pay KES ${book.price}`}
                        </button>
                    </form>
                )}

                {status === 'processing' && (
                    <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                        <p className="text-lg font-medium text-gray-800">Check your phone</p>
                        <p className="text-gray-500 mt-2">{message}</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="text-center py-6">
                        <div className="h-16 w-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Payment Successful!</h3>
                        <p className="text-gray-600 mb-6">Thank you for your purchase.</p>
                        <a
                            href={`/downloads/sample-book.pdf`}
                            download={`${book.title}.pdf`}
                            className="inline-block w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                        >
                            Download E-Book
                        </a>
                    </div>
                )}

                {status === 'failed' && (
                    <div className="text-center py-6">
                        <div className="h-16 w-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✕</div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Payment Failed</h3>
                        <p className="text-gray-600 mb-6">{message}</p>
                        <button
                            onClick={() => setStatus('input')}
                            className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CheckoutModal;
