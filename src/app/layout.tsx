import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: '%s | TCF Deutsche Campus',
    default: 'TCF Deutsche Campus Razidero',
  },
  description: 'Quality education for underprivileged children in Razidero, Pakistan',
  keywords: ['education', 'school', 'TCF', 'Pakistan', 'Razidero', 'Deutsche Campus'],
  metadataBase: new URL('https://tcf-deutsche-campus.vercel.app'),
  icons: {
    icon: 'https://www.tcf.org.pk/wp-content/uploads/2019/09/logo.svg',
    shortcut: 'https://www.tcf.org.pk/wp-content/uploads/2019/09/logo.svg',
    apple: 'https://www.tcf.org.pk/wp-content/uploads/2019/09/logo.svg',
    other: {
      rel: 'apple-touch-icon-precomposed',
      url: 'https://www.tcf.org.pk/wp-content/uploads/2019/09/logo.svg',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'TCF Deutsche Campus',
    images: [{
      url: 'https://www.tcf.org.pk/wp-content/uploads/2019/09/logo.svg',
      width: 800,
      height: 600,
      alt: 'TCF Logo'
    }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased dark:bg-gray-900`}>
        <ThemeProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow dark:bg-gray-900 dark:text-white">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
