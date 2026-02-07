'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import LiveLeaderboard from '@/components/LiveLeaderboard';
import { useAuth } from '@/hooks/useAuth';

const CHALLENGES = [
  { id: 1, title: "Inspect Element", points: 100, difficulty: "Easy", description: "Can you find the flag hidden in the source code of this page?" },
  { id: 2, title: "Includes", points: 100, difficulty: "Easy", description: "This page uses external resources. Can you find the flag hidden among them?" },
  { id: 3, title: "Transparent Login", points: 200, difficulty: "Medium", description: "The admin portal is protected by a login, but the gatekeeper might be keeping the keys in plain sight." },
  { id: 4, title: "Scripting Secret", points: 150, difficulty: "Medium", description: "A JavaScript variable holds the key. Can you extract it?" },
  { id: 5, title: "Roadblock", points: 150, difficulty: "Medium", description: "Even robots have rules to follow. What are they hiding?" },
  { id: 6, title: "Cookie Monster", points: 200, difficulty: "Hard", description: "Permissions are just cookies away. Become an admin!" },
  { id: 7, title: "Scrambled Message", points: 200, difficulty: "Hard", description: "This message looks like gibberish, but it's just encoded." },
  { id: 8, title: "Secrets", points: 250, difficulty: "Hard", description: "We've hidden several layers of security. Only the most persistent hunters will reach the end." },
];

export default function CTFDashboard() {
  const { user, userProfile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [user, loading, router]);

  if (loading || !user) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">GDG CTF 2026</h1>
          <p className="text-lg text-gray-600">Level up your hacking skills with these challenges!</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Challenges</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CHALLENGES.map((challenge) => {
                const isSolved = userProfile?.solved?.includes(challenge.id);
                return (
                  <Link 
                    key={challenge.id} 
                    href={`/ctf/challenges/${challenge.id}`}
                    className={`p-6 rounded-lg border-2 transition-all group ${
                      isSolved 
                        ? 'bg-green-50 border-green-200 hover:border-green-300' 
                        : 'bg-white border-gray-100 hover:border-blue-400 shadow-sm hover:shadow-md'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${
                        challenge.difficulty === 'Easy' ? 'bg-blue-100 text-blue-700' :
                        challenge.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {challenge.difficulty}
                      </span>
                      {isSolved && (
                        <span className="text-green-600 font-bold flex items-center">
                          <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Solved
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                      {challenge.id}. {challenge.title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1 mb-3 line-clamp-2">
                      {challenge.description}
                    </p>
                    <p className="text-gray-500 mt-2 font-semibold">{challenge.points} points</p>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-1">
            <LiveLeaderboard />
          </div>
        </div>
      </div>
    </div>
  );
}