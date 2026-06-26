import React from "react";
import logo from "../assets/logo.jpg";
const footerLinks = [
    {
        heading: "Platform",
        links: [
            { label: "About Us", href: "#" },
            { label: "Paid Courses", href: "#" },
            { label: "Test Series", href: "#" },
            { label: "Free Classes", href: "#" },
            { label: "PYQs", href: "#" },
        ],
    },
    {
        heading: "Study",
        links: [
            { label: "UPSC", href: "#" },
            { label: "SSC CGL", href: "#" },
            { label: "Banking PO", href: "#" },
            { label: "State PSC", href: "#" },
            { label: "GATE", href: "#" },
        ],
    },
    {
        heading: "Legal",
        links: [
            { label: "Privacy Policy", href: "#" },
            { label: "Terms of Service", href: "#" },
            { label: "Cookie Policy", href: "#" },
            { label: "Refund Policy", href: "#" },
        ],
    },
    {
        heading: "Contact",
        links: [
            { label: "Support Center", href: "#" },
            { label: "Affiliates", href: "#" },
            { label: "Careers", href: "#" },
            { label: "Blog", href: "#" },
        ],
    },
];

const socials = [
    {
        label: "YouTube",
        href: "#",
        icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
        ),
    },
    {
        label: "Telegram",
        href: "#",
        icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
        ),
    },
    {
        label: "Instagram",
        href: "#",
        icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
        ),
    },
    {
        label: "Twitter / X",
        href: "#",
        icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
];

export default function Footer() {
    return (
        <footer className="bg-gray-950 text-gray-400">

            {/* Top CTA strip */}
            <div className="border-b border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                        <p className="text-white font-bold text-lg">Ready to start your preparation?</p>
                        <p className="text-gray-400 text-sm mt-0.5">Join 50,000+ students already learning with Study Luck Field.</p>
                    </div>
                    <a
                        href="#"
                        className="flex-shrink-0 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors"
                    >
                        Browse courses →
                    </a>
                </div>
            </div>

            {/* Main footer body */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10">

                    {/* Brand column — spans 2 cols on lg */}
                    <div className="lg:col-span-2">
                        {/* Logo */}
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-blue-100 bg-white shadow-sm">
                                <img src={logo} alt="DM Studies logo" className="h-full w-full object-contain " />
                            </div>
                            <span className="text-white font-bold text-lg tracking-tight">DM Studies</span>
                        </div>

                        <p className="text-sm leading-relaxed text-gray-400 mb-6 max-w-xs">
                            Welcome to DM Studies – The Reality Check Your Preparation Needs.
                        </p>

                        {/* Socials */}
                        <div className="flex items-center gap-2">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    aria-label={s.label}
                                    className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-blue-600 text-gray-400 hover:text-white flex items-center justify-center transition-colors"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>

                        {/* Contact info */}
                        <div className="mt-6 space-y-2">
                            <a href="mailto:support@dmstudies.in" className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-400 transition-colors">
                                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                support@dmstudies.in
                            </a>
                            <a href="tel:+911234567890" className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-400 transition-colors">
                                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                +91 12345 67890
                            </a>
                        </div>
                    </div>

                    {/* Link columns */}
                    {footerLinks.map((col) => (
                        <div key={col.heading}>
                            <p className="text-white text-sm font-semibold mb-4 tracking-wide">{col.heading}</p>
                            <ul className="space-y-2.5">
                                {col.links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-gray-500 hover:text-blue-400 transition-colors"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-gray-600">
                        © 2026 DM Studies. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <a href="#" className="text-xs text-gray-600 hover:text-blue-400 transition-colors">Privacy</a>
                        <a href="#" className="text-xs text-gray-600 hover:text-blue-400 transition-colors">Terms</a>
                        <a href="#" className="text-xs text-gray-600 hover:text-blue-400 transition-colors">Cookies</a>
                    </div>
                    
                </div>
            </div>

        </footer>
    );
}