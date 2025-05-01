'use client';

import { usePathname } from 'next/navigation';
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isEntryPage = pathname === '/';

  return (
    <div className="flex flex-col min-h-screen">
      {!isEntryPage && <Navbar />}
      <main className="flex-grow dark:bg-gray-900 dark:text-white">
        {children}
      </main>
      {!isEntryPage && <Footer />}
    </div>
  );
} 