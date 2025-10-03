import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "SERVICES", href: "#" },
    { label: "ABOUT US", href: "#" },
    { label: "CONTACT US", href: "#" },
    { label: "CAREERS", href: "#" },
  ];

  return (
    <header className="bg-primary">
      {/* Top bar */}
      <div className="mx-auto md:mx-[80px] max-w-full px-6 md:px-[0px] py-6 flex items-center justify-between">
      
        <a href="#" className="inline-flex items-center gap-2">
          <img
            src="/assets/Logo.png"
            alt="Logo"
            className="h-10 w-auto"
          />
        </a>

       
        <nav className="hidden md:flex">
          <ul className="flex items-center gap-7 font-inter font-medium text-sm text-white">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="hover:underline underline-offset-4 decoration-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-sm"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-white/20 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          
          <span className="sr-only">Open main menu</span>
          <div className="space-y-1.5">
            <span
              className={`block h-[2px] w-5 bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`block h-[2px] w-5 bg-current transition-opacity ${open ? "opacity-0" : "opacity-100"}`}
            />
            <span
              className={`block h-[2px] w-5 bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      
      <nav
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <ul className="px-6 pb-6 space-y-3 font-inter font-medium text-sm text-white">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="block w-full rounded-md px-3 py-2 hover:bg-white/10 focus:bg-white/15 focus:outline-none"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
