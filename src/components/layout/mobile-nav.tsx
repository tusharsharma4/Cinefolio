'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Bookmark, BarChart3, User, History, Film } from 'lucide-react';
import { useAuth } from '@/features/auth/context/auth-context';
import { useProfile } from '@/features/profile/context/profile-context';
import { getAvatarOption } from '@/features/profile/types';

interface MobileNavProps {
  onOpenAuth?: (mode: 'login' | 'register') => void;
  hidden?: boolean;
}

export function MobileNav({ onOpenAuth, hidden = false }: MobileNavProps) {
  const pathname = usePathname();
  const { user } = useAuth();
  const { activeProfile, setIsPickerOpen } = useProfile();
  const navItems = [
    { title: 'Home', href: '/', icon: Home },
    { title: 'Anime', href: '/anime', icon: Film },
    { title: 'Library', href: '/watchlist', icon: Bookmark },
    { title: 'History', href: '/history', icon: History },
    { title: 'Stats', href: '/stats', icon: BarChart3 },
  ];

  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-50 md:hidden bg-zinc-950 border-t border-white/10 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pl-[max(0.5rem,env(safe-area-inset-left))] pr-[max(0.5rem,env(safe-area-inset-right))] transition-transform duration-300 ease-out will-change-transform motion-reduce:transition-none ${
        hidden ? 'translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      <nav className="grid grid-cols-6 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-11 flex-col items-center justify-center gap-1 min-w-0 px-0.5 rounded-xl transition-colors duration-200 select-none ${
                isActive
                  ? 'text-red-500 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 active:scale-95'
              }`}
            >
              <div className={`relative p-1 rounded-full transition-colors ${isActive ? 'bg-red-500/15' : ''}`}>
                <Icon className={`h-5 w-5 ${isActive ? 'text-red-500 stroke-[2.5]' : 'text-zinc-400 stroke-2'}`} />
              </div>
              <span className="text-[10px] tracking-tight leading-none">{item.title}</span>
            </Link>
          );
        })}

        {/* Auth / Profile Tab */}
        <button
          onClick={() => {
            if (user && activeProfile) {
              setIsPickerOpen(true);
            } else if (onOpenAuth) {
              onOpenAuth('login');
            }
          }}
          className={`flex min-h-11 flex-col items-center justify-center gap-1 min-w-0 px-0.5 rounded-xl transition-colors duration-200 select-none text-zinc-400 hover:text-zinc-200 active:scale-95`}
        >
          <div className="relative flex items-center justify-center">
            {user && activeProfile ? (
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-600/80 shadow-md overflow-hidden p-0.5 border border-white/20">
                <img
                  src={getAvatarOption(activeProfile.avatarUrl).url}
                  alt={activeProfile.name}
                  className="h-full w-full object-cover rounded-full"
                />
              </div>
            ) : user ? (
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white font-bold text-[10px] shadow-md">
                {user.email?.charAt(0).toUpperCase()}
              </div>
            ) : (
              <div className="p-1">
                <User className="h-5 w-5 text-zinc-400 stroke-2" />
              </div>
            )}
          </div>
          <span className="text-[10px] tracking-tight leading-none max-w-full truncate">
            {user && activeProfile ? activeProfile.name : user ? 'Profile' : 'Sign In'}
          </span>
        </button>
      </nav>
    </div>
  );
}


