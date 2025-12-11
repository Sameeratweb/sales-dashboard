'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm dark:bg-gray-800">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <Link 
            href="/" 
            className="text-xl font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
          >
            Sales Analytics
          </Link>
          <div className="flex items-center space-x-6">
            <Link 
              href="/dashboard" 
              className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-white font-medium transition-colors"
            >
              Dashboard
            </Link>
            <a 
              href="https://github.com/yourusername/sales-dashboard" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
