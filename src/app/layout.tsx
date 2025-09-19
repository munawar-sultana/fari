import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web Designer",
  description: "Simple Web Designer Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-50 text-gray-800">
        {/* اوپر والا حصہ */}
        <header className="bg-blue-600 text-white p-4 flex justify-between">
          <h1 className="text-xl font-bold">Web Designer</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>

        {/* مین مواد */}
        <main className="p-6">{children}</main>

        {/* فوٹر */}
        <footer className="bg-gray-200 text-center py-4 mt-8">
          <p>© 2025 Web Designer. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
