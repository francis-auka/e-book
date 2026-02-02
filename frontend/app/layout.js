import './globals.css';

export const metadata = {
    title: 'E-Book Store | M-Pesa Test',
    description: 'A simple e-book store for testing M-Pesa Integration',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="antialiased min-h-screen bg-gray-50">{children}</body>
        </html>
    );
}
