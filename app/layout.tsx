import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bobur Mirzo Portfolio',
  description: 'Next.js portfolio with full project showcase and admin panel.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
