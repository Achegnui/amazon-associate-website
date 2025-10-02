'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Hop as Home, ShoppingBag, Settings } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="bg-[#232F3E] text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold">
              Amazon <span className="text-[#FF9900]">Associates</span>
            </div>
          </Link>

          <nav className="flex space-x-1">
            <Link
              href="/"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                isActive('/')
                  ? 'bg-[#FF9900] text-white'
                  : 'hover:bg-white/10'
              }`}
            >
              <Home size={20} />
              <span className="hidden sm:inline">Home</span>
            </Link>

            <Link
              href="/browse"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                isActive('/browse')
                  ? 'bg-[#FF9900] text-white'
                  : 'hover:bg-white/10'
              }`}
            >
              <ShoppingBag size={20} />
              <span className="hidden sm:inline">Browse</span>
            </Link>

            <Link
              href="/settings"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                isActive('/settings')
                  ? 'bg-[#FF9900] text-white'
                  : 'hover:bg-white/10'
              }`}
            >
              <Settings size={20} />
              <span className="hidden sm:inline">Settings</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
