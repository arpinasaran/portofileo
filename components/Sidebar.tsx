'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FolderOpen, Trophy, BookMarked } from 'lucide-react';

const nav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/projects', label: 'Projects', icon: FolderOpen },
  { href: '/competitions', label: 'Competitions', icon: Trophy },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed top-0 left-0 h-screen w-56 bg-cream-100 border-r border-cream-200 flex flex-col z-10">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-cream-200">
        <div className="flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-green-500" />
          <span className="font-semibold text-brown-700 text-lg tracking-tight">portofileo</span>
        </div>
        <p className="text-xs text-brown-400 mt-0.5">my portfolio bank</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? 'bg-green-500 text-white'
                  : 'text-brown-600 hover:bg-cream-200 hover:text-brown-700'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="px-6 py-4 border-t border-cream-200">
        <p className="text-xs text-brown-300">v0.1.0</p>
      </div>
    </aside>
  );
}
