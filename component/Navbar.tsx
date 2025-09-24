"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@firebase/config";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div><nav className="w-full bg-blue-500 shadow-md fixed top-0 left-0 z-[999]">
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
   
    

    {/* Links */}
    <div className="flex space-x-6 items-center">
      <Link href="/" className="text-black hover:text-white">
        Home
      </Link>
      <Link href="/properties" className="text-black hover:text-white">
        Properties
      </Link>
      <Link href="/about" className="text-black hover:text-white">
        About
      </Link>
      <Link href="/contact" className="text-black hover:text-white">
        Contact
      </Link>
    </div>

    {/* Buttons */}
    <div className="hidden md:flex space-x-2">
      {!user && (
        <>
          <Link href="/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg">
            Login
          </Link>
          <Link href="/signup" className="px-4 py-2 bg-green-600 text-white rounded-lg">
            Signup
          </Link>
        </>
      )}
      {user && (
        <Link href="/dashboard" className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg">
          Dashboard
        </Link>
      )}
    </div>

    {/* Mobile menu button */}
    
  </div>
</nav>
</div>
  )
}
