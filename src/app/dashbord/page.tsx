"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@firebase/config"; // adjust path
import { onAuthStateChanged, updateEmail } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState({ name: "", phone: "", address: "", email: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/login");
      } else {
        setUser(user);

        const userDoc = doc(db, "users", user.uid);
        const docSnap = await getDoc(userDoc);

        if (docSnap.exists()) {
          setProfile(docSnap.data() as any);
        } else {
          // ✅ Default email as empty string if null
          const initialProfile = {
            name: "",
            phone: "",
            address: "",
            email: user.email || "",
          };
          await setDoc(userDoc, initialProfile);
          setProfile(initialProfile);
        }

        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    if (!user) return;

    try {
      const userDoc = doc(db, "users", user.uid);
      await setDoc(userDoc, profile); // update Firestore

      // update Firebase Auth email if changed
      if (user.email !== profile.email) {
        await updateEmail(user, profile.email);
      }

      setMessage("Profile updated successfully ✅");
    } catch (err: any) {
      setMessage(err.message);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">User Dashboard</h1>
      {message && <p className="text-green-600 mb-2">{message}</p>}

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={profile.name}
        onChange={handleChange}
        className="w-full p-2 border mb-2 rounded"
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={profile.email}
        onChange={handleChange}
        className="w-full p-2 border mb-2 rounded"
      />
      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={profile.phone}
        onChange={handleChange}
        className="w-full p-2 border mb-2 rounded"
      />
      <input
        type="text"
        name="address"
        placeholder="Address"
        value={profile.address}
        onChange={handleChange}
        className="w-full p-2 border mb-2 rounded"
      />

      <button
        onClick={handleUpdate}
        className="w-full p-2 bg-blue-600 text-white rounded mt-2"
      >
        Update Profile
      </button>
    </div>
  );
}
