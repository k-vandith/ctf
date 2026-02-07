'use client';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function FlagSubmissionForm({ challengeId }: { challengeId: number }) {
  const [flag, setFlag] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
  const [loading, setLoading] = useState(false);
  const { userProfile } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userProfile) {
      setStatus({ type: 'error', message: 'You must be logged in to submit a flag.' });
      return;
    }

    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/submit-flag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challengeId,
          flag,
          uid: userProfile.uid
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: `Correct! You earned ${data.points} points.` });
        setFlag('');
      } else {
        setStatus({ type: 'error', message: data.error || 'Incorrect flag.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'An error occurred. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const isSolved = userProfile?.solved?.includes(challengeId);

  return (
    <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">Submit Flag</h3>
      
      {isSolved ? (
        <div className="p-4 bg-green-100 text-green-700 rounded-md border border-green-200">
          ✅ You have already solved this challenge!
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <div>
            <input
              type="text"
              placeholder="gdgctf{...}"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              value={flag}
              onChange={(e) => setFlag(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 px-4 rounded-md text-white font-medium transition-colors ${
              loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {loading ? 'Submitting...' : 'Submit Flag'}
          </button>
          
          {status.type && (
            <div className={`p-3 rounded-md text-sm ${
              status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {status.message}
            </div>
          )}
        </form>
      )}
    </div>
  );
}
