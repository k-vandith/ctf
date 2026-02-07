'use client';
import { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '@/lib/firebase';
import { useAuth } from '@/hooks/useAuth';

interface Player {
  uid: string;
  username: string;
  score: number;
  solved: number[];
}

export default function LiveLeaderboard() {
  const [players, setPlayers] = useState<Player[]>([]);
  const { userProfile } = useAuth();

  useEffect(() => {
    const leaderboardRef = ref(database, 'leaderboard');
    
    const unsubscribe = onValue(leaderboardRef, (snapshot) => {
      const data = snapshot.val() || {};
      const playersArray = Object.entries(data).map(([uid, p]: [string, any]) => ({
        uid,
        username: p.username || 'Anonymous',
        score: p.score || 0,
        solved: p.solved || [],
        lastUpdate: p.lastUpdate || 0
      }));
      
      playersArray.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (b.solved.length !== a.solved.length) return b.solved.length - a.solved.length;
        return a.lastUpdate - b.lastUpdate; // Earlier update (tie-break)
      });
      setPlayers(playersArray);
    }, (error) => {
      console.error("Leaderboard error:", error);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <span className="mr-2">🏆</span> Live Leaderboard
        </h2>
        <div className="flex items-center">
          <span className="relative flex h-3 w-3 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">Live</span>
        </div>
      </div>

      <div className="space-y-2">
        {players.length === 0 ? (
          <p className="text-center text-gray-400 py-8 italic">No players yet. Be the first to join!</p>
        ) : (
          players.map((player, idx) => (
            <div 
              key={player.uid} 
              className={`flex justify-between items-center p-4 rounded-md border transition-all ${
                userProfile?.uid === player.uid 
                  ? 'bg-blue-50 border-blue-200 ring-1 ring-blue-300' 
                  : 'bg-white border-gray-100 hover:border-gray-200'
              }`}
            >
              <div className="flex items-center">
                <div className="w-10 text-center font-bold text-gray-500">
                  {idx === 0 && <span className="text-2xl">🥇</span>}
                  {idx === 1 && <span className="text-2xl">🥈</span>}
                  {idx === 2 && <span className="text-2xl">🥉</span>}
                  {idx > 2 && <span>#{idx + 1}</span>}
                </div>
                <div className="ml-4">
                  <span className={`font-semibold ${userProfile?.uid === player.uid ? 'text-blue-700' : 'text-gray-800'}`}>
                    {player.username}
                  </span>
                  {userProfile?.uid === player.uid && (
                    <span className="ml-2 text-xs bg-blue-200 text-blue-800 px-2 py-0.5 rounded-full">You</span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-indigo-600">{player.score} pts</div>
                <div className="text-xs text-gray-500 font-medium">
                  {player.solved?.length || 0} / 8 solved
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
