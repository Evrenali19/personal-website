export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-[#111]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#333]">
          © {new Date().getFullYear()} Ali Evren Duman
        </p>
        <p className="text-xs text-[#222]">
          Built with Next.js · Tailwind CSS · Framer Motion
        </p>
      </div>
    </footer>
  );
}
