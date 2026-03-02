"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const games = [{ name: "Home", href: "/" }];

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center relative">
              <Image
                src="/images/logo.png"
                alt="Coreball Games Logo"
                fill
                className="object-cover"
              />
            </div>
            <span
              className="font-bold text-2xl hidden sm:block"
              style={{
                color: "white",
                textShadow: `
                  -2px -2px 0 #2b3a90,
                  2px -2px 0 #2b3a90,
                  -2px 2px 0 #2b3a90,
                  2px 2px 0 #2b3a90,
                  0 4px 0 #2b3a90,
                  0 5px 0 #1e2870,
                  0 6px 0 #1e2870,
                  0 7px 4px rgba(0,0,0,0.3)
                `,
                letterSpacing: "0.05em",
              }}
            >
              Coreball
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {games.map((game) => (
              <Link
                key={game.href}
                href={game.href}
                className="text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {game.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-gray-900 p-2"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-2">
              {games.map((game) => (
                <Link
                  key={game.href}
                  href={game.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-blue-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {game.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
