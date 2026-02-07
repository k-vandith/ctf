'use client';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/auth/login');
  };

  return (
    <nav className="bg-gray-900 border-b border-gray-800 p-4 text-white flex justify-between items-center sticky top-0 z-50">
      <Link href="/" className="text-xl font-bold flex items-center group">
        <div className="mr-3 group-hover:scale-105 transition-transform">
          <img 
            src="https://gdg-klhb.vercel.app/gdg-logo.png" 
            alt="GDG Logo" 
            className="h-10 w-auto object-contain"
          />
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-white tracking-tighter text-lg font-black uppercase">GDG CTF</span>
          <span className="text-blue-400 text-[10px] font-bold tracking-[0.2em] uppercase">Season 2026</span>
        </div>
      </Link>
      <div>
        {!loading && (user ? (
          <div className="flex items-center space-x-6">
            <Link href="/ctf" className="font-semibold hover:text-blue-400 transition-colors">Challenges</Link>
            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-bold transition-all shadow-md hover:shadow-lg active:scale-95">
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-6">
            <Link href="/auth/login" className="font-semibold hover:text-blue-400 transition-colors">Sign In</Link>
            <Link href="/auth/register" className="bg-google-blue hover:bg-blue-600 text-white px-5 py-2 rounded-xl font-bold transition-all shadow-md hover:shadow-lg active:scale-95">
              Register
            </Link>
          </div>
        ))}
      </div>
    </nav>
  );
}