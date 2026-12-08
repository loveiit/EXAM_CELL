import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'EXAM CELL | School of Artificial Intelligence', description: 'Department examination and proctoring portal' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
