/* "use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-green-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">

      
          <div className="flex items-center gap-2">
            <div className="text-2xl">🗑️</div>

            <Link
              href="/"
              className="font-bold text-xl"
            >
              Smart Trash AI
            </Link>
          </div>

         
          <div className="flex gap-6">
            <Link
              href="/"
              className="hover:text-yellow-300 transition"
            >
              Dashboard
            </Link>

            <Link
              href="/logs"
              className="hover:text-yellow-300 transition"
            >
              Trash Logs
            </Link>

            <Link
              href="/statistics"
              className="hover:text-yellow-300 transition"
            >
              Statistics
            </Link>

            <Link
              href="/settings"
              className="hover:text-yellow-300 transition"
            >
              Settings
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
} */


"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-green-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">

        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="text-2xl">🗑️</div>

            <Link
              href="/"
              className="font-bold text-xl"
            >
              Smart Trash AI
            </Link>
          </div>

          {/* Menu */}
          <div className="flex items-center gap-6">

            <Link
              href="/"
              className="hover:text-yellow-300"
            >
              Dashboard
            </Link>

            <Link
              href="/logs"
              className="hover:text-yellow-300"
            >
              Trash Logs
            </Link>

            <Link
              href="/statistics"
              className="hover:text-yellow-300"
            >
              Statistics
            </Link>

            {/* Login Status */}
            {session ? (
              <div className="flex items-center gap-3">

                <div className="text-sm">
                  {session.user?.email}
                </div>

                <button
                  onClick={() => signOut()}
                  className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
                >
                  Logout
                </button>

              </div>
            ) : (
              <Link
                href="/login"
                className="bg-white text-green-700 px-3 py-1 rounded hover:bg-gray-200"
              >
                Login
              </Link>
            )}

          </div>

        </div>

      </div>
    </nav>
  );
}