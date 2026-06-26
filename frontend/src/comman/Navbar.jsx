import { useState } from "react";
import logo from "../assets/logo.jpg";
import { Link } from "react-router";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Paid Courses", href: "#" },
  { label: "Paid Test Series", href: "#" },
  { label: "PYQs", href: "#" },
  { label: "Free Classes", href: "#" },
];

const CATEGORIES = [
  { label: "All", href: "#" },
  { label: "UPSC", href: "#" },
  { label: "State PSC", href: "#" },
  { label: "Banking", href: "#" },
  { label: "Defence", href: "#" },
  { label: "SSC", href: "#" },
];

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-20 gap-3">

            {/* Logo */}
            <a href="#" className="flex items-center gap-2 mr-6 flex-shrink-0">
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-orange-100 bg-white">
                <img src={logo} alt="DM Studies logo" className="h-full w-full object-contain" />
              </div>
              <span className="hidden sm:block font-bold text-gray-800 text-sm">DM Studies</span>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1 flex-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setActiveLink(link.label)}
                  className={`relative px-4 py-2 rounded-lg text-[15px] font-medium transition-all duration-200 whitespace-nowrap group overflow-hidden ${activeLink === link.label
                      ? "text-orange-600 font-semibold"
                      : "text-black hover:text-orange-600"
                    }`}
                >
                  {/* Down-to-Up Text Animation Container */}
                  <span className="relative block h-5 overflow-hidden pointer-events-none">
                    {/* Default Text */}
                    <span className={`block transition-transform duration-300 ease-out transform group-hover:-translate-y-full`}>
                      {link.label}
                    </span>
                    {/* Hover/Active Text */}
                    <span className={`absolute top-0 left-0 block transition-transform duration-300 ease-out transform translate-y-full group-hover:translate-y-0 ${activeLink === link.label ? "text-orange-600 font-semibold" : "text-orange-500"
                      }`}>
                      {link.label}
                    </span>
                  </span>

                  {/* Underline indicator */}
                  <span
                    className={`absolute bottom-0 left-4 right-4 h-0.5 bg-orange-600 transition-all duration-300 origin-center ${activeLink === link.label
                        ? "opacity-100 scale-x-100"
                        : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"
                      }`}
                  />
                </a>
              ))}
            </div>

            {/* Right side controls */}
            <div className="flex items-center gap-1.5 ml-auto">

              {/* Search */}
              <div className="flex items-center gap-1">
                {searchOpen && (
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search..."
                    onBlur={() => setSearchOpen(false)}
                    className="hidden sm:block w-40 px-3 py-1.5 text-sm border border-gray-200 rounded-lg outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-100 transition-all"
                  />
                )}
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 transition-colors"
                  aria-label="Search"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <circle cx="11" cy="11" r="8" />
                    <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
                  </svg>
                </button>
              </div>

              {/* Category dropdown */}
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setCategoryOpen(!categoryOpen)}
                  className="flex items-center gap-1.5 px-3 h-8 rounded-lg border border-gray-200 bg-white text-xs text-gray-600 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 transition-colors font-medium"
                >
                  {selectedCategory}
                  <svg
                    className={`w-3 h-3 transition-transform duration-200 ${categoryOpen ? "rotate-180" : ""}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {categoryOpen && (
                  <div className="absolute top-full right-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.label}
                        onClick={() => { setSelectedCategory(cat.label); setCategoryOpen(false); }}
                        className={`w-full text-left px-4 py-2 text-xs transition-colors ${selectedCategory === cat.label
                          ? "text-orange-600 bg-orange-50 font-medium"
                          : "text-gray-700 hover:bg-orange-50 hover:text-orange-600"
                          }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>


              <div className="hidden lg:flex items-center gap-3">
                <div className="group overflow-hidden flex items-center gap-3 bg-orange-500 p-2 px-4 rounded-lg text-black font-medium hover:bg-orange-500 transition-colors cursor-pointer">
                  <Link to='/login' className="relative block h-6 overflow-hidden">
                    {/* Default Text (Jo normal screen par dikhega) */}
                    <span className="block transition-transform duration-300 transform group-hover:-translate-y-full">
                      Login
                    </span>
                    {/* Hover Text (Jo hover karne par niche se upar aayega) */}
                    <span className="absolute top-0 left-0 block transition-transform duration-300 transform translate-y-full group-hover:translate-y-0">
                      Login
                    </span>
                  </Link>
                </div>
                <div className="group overflow-hidden flex items-center gap-3 bg-orange-500 p-2 px-4 rounded-lg text-black font-medium hover:bg-orange-500 transition-colors cursor-pointer">
                  <Link to='/register' className="relative block h-6 overflow-hidden">
                    {/* Default Text (Jo normal screen par dikhega) */}
                    <span className="block transition-transform duration-300 transform group-hover:-translate-y-full">
                      Register
                    </span>
                    {/* Hover Text (Jo hover karne par niche se upar aayega) */}
                    <span className="absolute top-0 left-0 block transition-transform duration-300 transform translate-y-full group-hover:translate-y-0">
                      Register
                    </span>
                  </Link>
                </div>
              </div>
              {/* Profile button */}
              <button
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-orange-600 text-white hover:bg-orange-700 active:scale-95 transition-all"
                aria-label="User profile"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-4 pb-3 pt-2">
            {/* Mobile search */}
            <div className="mb-3">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-100 transition-all"
              />
            </div>

            {/* Mobile nav links */}
            <div className="space-y-0.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => { setActiveLink(link.label); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeLink === link.label
                    ? "bg-orange-50 text-orange-600"
                    : "text-gray-700 hover:bg-gray-50 hover:text-orange-600"
                    }`}
                >
                  {activeLink === link.label && (
                    <span className="w-1 h-1 rounded-full bg-orange-600 flex-shrink-0" />
                  )}
                  {link.label}
                </a>
              ))}
            </div>

            {/* Mobile category pills */}
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">Category</p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.label}
                    onClick={() => setSelectedCategory(cat.label)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${selectedCategory === cat.label
                      ? "bg-orange-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                      }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Click-outside overlay */}
        {categoryOpen && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => setCategoryOpen(false)}
          />
        )}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </nav>
    </>
  );
}