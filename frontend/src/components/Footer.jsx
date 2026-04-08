import * as Icons from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-white/10 backdrop-blur-[20px] p-6 z-5">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between">
        <span className="text-sm text-white/80 font-jakarta">© 2024 Your Wedding Photos</span>
        <div className="flex items-center gap-6">
          <a href="/privacy" className="text-sm text-white/80 font-jakarta hover:underline transition">
            Privacy Policy
          </a>
          <a href="/contact" className="text-sm text-white/80 font-jakarta hover:underline transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}