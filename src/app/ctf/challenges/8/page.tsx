import Link from 'next/link';
import FlagSubmissionForm from '@/components/FlagSubmissionForm';

export default function Challenge8Page() {
  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
        <div className="bg-google-red p-6 text-white">
          <h1 className="text-3xl font-bold">Challenge 8: Secrets</h1>
          <p className="opacity-90 mt-2 font-medium">There are some secrets hidden on this server. Can you find them all?</p>
        </div>
        
        <div className="p-8 text-center">
          <div className="py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">The deep web awaits...</h2>
            <p className="text-gray-500 mb-8 text-lg">
              "We've hidden several layers of security. Only the most persistent hunters will reach the end."
            </p>
            <a 
              href="/challenges/8/index.html" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-google-red text-white font-bold rounded-full hover:bg-red-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span>Explore the Secrets</span>
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            <p className="mt-4 text-sm text-gray-400 font-mono">/challenges/8/index.html</p>
          </div>
          
          <div className="mt-8 border-t pt-8">
            <FlagSubmissionForm challengeId={8} />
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