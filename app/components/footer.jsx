export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060607] text-center py-6 px-4">
      <p className="text-xs text-neutral-500">
        <span className="text-[#ff2bd6]">$</span> echo &quot;© {new Date().getFullYear()} Ivan Puga Macias&quot;
      </p>
    </footer>
  );
}
