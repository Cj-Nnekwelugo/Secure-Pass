import logo from '../assets/sicherpass-logo.PNG'

function Header() {
  return (
    <header className="sticky top-0 z-40 flex flex-col gap-4 bg-[#f5f8f7]/95 py-5 backdrop-blur-md sm:gap-5 sm:py-7">
      <div className="flex items-center justify-between">
        <a href="/" className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
          <img src={logo} alt="" className="h-9 w-9 rounded-xl object-contain shadow-lg shadow-emerald-900/10" />
          <span className="text-[17px] font-bold tracking-tight text-[#102b3f]">Sicher<span className="text-emerald-700">Pass</span></span>
        </a>
        <div className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-2.5 py-1.5 text-[11px] font-medium text-slate-600 sm:px-3 sm:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="sm:hidden">On-device</span>
          <span className="hidden sm:inline">Generated on your device</span>
        </div>
      </div>
      <nav aria-label="Main navigation" className="flex flex-wrap gap-1 border-b border-slate-200/80 pb-3 text-xs font-semibold sm:gap-2 sm:text-sm">
        <a href="#generator" className="rounded-lg px-3 py-2 text-slate-700 transition hover:bg-white hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-700">Generator</a>
        <a href="#safety-tips" className="rounded-lg px-3 py-2 text-slate-700 transition hover:bg-white hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-700">Safety tips</a>
        <a href="#privacy" className="rounded-lg px-3 py-2 text-slate-700 transition hover:bg-white hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-700">Privacy</a>
        <a href="#faq" className="rounded-lg px-3 py-2 text-slate-700 transition hover:bg-white hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-700">FAQ</a>
      </nav>
    </header>
  )
}

export default Header