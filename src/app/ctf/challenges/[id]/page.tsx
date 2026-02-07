import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import FlagSubmissionForm from '@/components/FlagSubmissionForm';

export default async function ChallengePage({ params }: { params: Promise<{ id: string }> }) {
  const { id: idParam } = await params;
  const id = parseInt(idParam);
  
  // Challenge 8 is handled by its own page file in /src/app/ctf/challenges/8/page.tsx
  if (id === 8) {
    return redirect('/ctf/challenges/8');
  }

  // Valid challenges are 1-7
  const isValidChallenge = !isNaN(id) && id >= 1 && id <= 7;
  
  if (!isValidChallenge) {
    return notFound();
  }

  const challengeTitles: Record<number, string> = {
    1: "Inspect Element",
    2: "Includes",
    3: "Local Authority",
    4: "Scripting Secret",
    5: "Roadblock",
    6: "Cookie Monster",
    7: "Scrambled Message"
  };

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
        <div className="bg-google-blue p-6 text-white">
          <h1 className="text-3xl font-bold">Challenge {id}: {challengeTitles[id]}</h1>
          <p className="opacity-90 mt-2 font-medium">Find the hidden flag in the challenge page!</p>
        </div>
        
        <div className="p-8">
          {id === 5 ? (
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-100 mb-8">
              <p className="mb-4 text-lg text-gray-800">
                "I've hidden a secret file on this server, but I've told the robots not to look at it."
              </p>
              <p className="text-gray-600 italic">
                Hint: Most websites have a <code>/robots.txt</code> file to guide search engine crawlers. Look at the root of the site.
              </p>
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 mb-8">
              <h2 className="text-xl font-semibold mb-4 text-gray-700">Ready to investigate?</h2>
              <p className="text-gray-500 mb-8">The challenge content is hosted on a separate clean page to ensure no code interference.</p>
              <a 
                href={`/challenges/${id}/index.html`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-google-blue text-white font-bold rounded-full hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span>Launch Challenge Page</span>
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <p className="mt-4 text-sm text-gray-400">Opens in a new tab</p>
            </div>
          )}
          
          <div className="mt-8 border-t pt-8">
            <FlagSubmissionForm challengeId={id} />
          </div>
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <Link 
          href="/ctf"
          className="text-gray-500 hover:text-gray-700 font-medium flex items-center justify-center mx-auto"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
