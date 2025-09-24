"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@firebase/config"; // adjust path
import Link from "next/link";

export default function HomePage() {
 const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        router.push("/properties");
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  if (loading) return <p>Loading...</p>;

  return (
 <main>
      <section
        className="relative bg-cover bg-center min-h-screen"
        style={{ backgroundImage: "url('/assets/background/herobanner.webp')" }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Text and Buttons */}
        <div className="relative z-10 container mx-auto px-6 pt-16 md:pt-32 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Find Your Dream Home
          </h1>
          <p className="mt-4 text-white text-xl md:text-2xl">
            Discover the best real estate deals with Bluebrick Realty.
          </p>

          {/* Show Login/Signup only if user is not logged in */}
          {!user && (
            <div className="mt-6 space-x-4">
              <Link href="/login">
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg">
                  Login
                </button>
              </Link>
              <Link href="/signup">
                <button className="px-6 py-3 bg-green-600 text-white rounded-lg">
                  Signup
                </button>
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}