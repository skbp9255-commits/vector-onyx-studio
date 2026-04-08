import * as Icons from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-10 bg-white/80 backdrop-blur-[20px] border-0">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between py-6 px-10">
        <span className="font-jakarta text-2xl font-bold tracking-tight text-gray-900">Your Photos</span>
        <button className="font-jakarta text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full px-8 py-4 shadow-lg hover:scale-105 transition-transform duration-200">
          Contact
        </button>
      </div>
    </header>
  );
}