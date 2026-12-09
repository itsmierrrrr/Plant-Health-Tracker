import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import type { ReactNode } from 'react';

type MainLayoutProps = {
  children: ReactNode;
};

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#1F3B2E]">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_8%_12%,rgba(232,240,216,0.12),transparent_26%),radial-gradient(circle_at_90%_8%,rgba(71,107,73,0.1),transparent_28%)]" />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}