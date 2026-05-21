'use client';
import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['300', '400', '600', '700'] });

export default function RootLayout({ children }) {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.className} bg-[#0f172a] text-slate-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}