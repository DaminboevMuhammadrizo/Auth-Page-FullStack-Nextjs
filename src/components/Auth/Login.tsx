'use client'

import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from "react";

function Login() {

  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      router.push('/profile')
      return;
    }
  }, [router])

  const [data, setData] = useState({
    email: '',
    password: '',
  });


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await axios.post('/api/auth/login', data);

      if (res.status === 200) {
        alert("Login successful ✅");

        const { accessToken, refreshToken } = res.data;

        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);

        router.push('/profile');
      }
    } catch (err: any) {
      // Agar backend 400 qaytarsa
      if (err.response?.status === 400) {
        alert(err.response.data.error); // "Invalid username or password"
      } else {
        alert("Something went wrong!");
      }
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold mb-10 text-center">Login</h1>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email" className="block text-sm mb-1">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            value={data.email}
            onChange={(e) => setData(prev => ({ ...prev, email: e.target.value }))}
            className="w-full px-4 py-2 rounded bg-gray-700 text-white"
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm mb-1">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={data.password}
            onChange={(e) => setData(prev => ({ ...prev, password: e.target.value }))}
            className="w-full px-4 py-2 rounded bg-gray-700 text-white"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded font-semibold transition"
        >
          Login
        </button>
      </form>
    </>
  );
}

export default Login;
