export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <img 
              src="https://gdg-klhb.vercel.app/gdg-logo.png" 
              alt="GDG Logo" 
              className="h-8 w-auto opacity-80"
            />
            <div className="border-l border-gray-700 pl-4">
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest leading-tight">
                GDG KLH &bull; 2026
              </p>
              <p className="text-gray-500 text-[10px] font-medium uppercase tracking-tighter">
                System Status: Online
              </p>
            </div>
          </div>
          
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-gray-500">
            <span className="hover:text-google-blue transition-colors cursor-default">Privacy</span>
            <span className="hover:text-google-blue transition-colors cursor-default">Terms</span>
            <span className="hover:text-google-blue transition-colors cursor-default">Support</span>
          </div>

          <div className="text-gray-600 text-[10px] font-medium">
            &copy; 2026 GDG CTF. Hand-crafted for developers.
          </div>
        </div>
      </div>
    </footer>
  );
}
