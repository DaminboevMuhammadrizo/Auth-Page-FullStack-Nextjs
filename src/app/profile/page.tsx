'use client'

import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation"; // Routerni chaqiramiz
import { useEffect, useState } from "react";

interface User {
  id: number;
  email: string;
  age: number;
  gender: string;
  region: string;
  district: string;
}

function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      setError("Token not found, please login.");
      setLoading(false);
      return;
    }

    axios.get('/api/users', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => {
        setUser(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch user data");
        setLoading(false);
      })
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    router.push('/');
  }

  if (loading) return <div className="text-center text-gray-400 mt-20 text-lg">Loading...</div>
  if (error) return <div className="text-center text-red-500 mt-20 text-lg">{error}</div>

  return (
    <div className="max-w-md sm:max-w-lg mx-auto mt-16 p-8 bg-gray-900 rounded-xl shadow-lg text-white font-sans">
      <div className="flex flex-col items-center">
        {/* Avatar */}
        <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-white bg-gray-800 flex items-center justify-center">
          <Image
            src="/ozim.png"
            alt="User Avatar"
            width={144}
            height={144}
            className="object-cover"
            priority
          />
        </div>

        {/* Email */}
        <h2 className="mt-6 text-2xl sm:text-3xl font-semibold tracking-wide">{user?.email}</h2>

        {/* Details */}
        <div className="mt-4 w-full space-y-4 sm:space-y-5 text-base sm:text-lg">
          <InfoRow label="Age" value={user?.age.toString() || '-'} />
          <InfoRow label="Gender" value={user?.gender} />
          <InfoRow label="Region" value={user?.region} />
          <InfoRow label="District" value={user?.district} />
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="mt-8 px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded transition"
        >
          Logout
        </button>
      </div>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between border-b border-gray-700 py-3 text-gray-300">
      <span className="font-medium">{label}:</span>
      <span className="font-semibold text-white">{value || 'N/A'}</span>
    </div>
  )
}

export default Profile;
