'use client'

import { districts, regions } from "@/data/data";
import axios from "axios";
import { useState } from "react";

function Register() {
  const [selectedRegion, setSelectedRegion] = useState("");
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    age: '',
    gender: '',
    region: '',
    district: '',
  });

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedRegion(value);
    setFormData(prev => ({ ...prev, region: value, district: '' }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await axios.post('/api/auth/register', {
        ...formData,
        age: +formData.age,
      });

      if (res.status === 200) {
        alert("Ro'yxatdan o'tdingiz ✅");
        const { accessToken, refreshToken } = res.data;

        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);


      }
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Xatolik yuz berdi!';
      alert(msg);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold mb-6 text-center">Register Page</h1>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded bg-gray-700 text-white"
          />
        </div>

        {/* Password */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Choose a password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded bg-gray-700 text-white"
          />
        </div>

        {/* Age + Gender */}
        <div className="flex gap-4">
          {/* Age */}
          <div className="w-1/2">
            <label htmlFor="age" className="block text-sm font-medium mb-1">Age</label>
            <input
              type="number"
              id="age"
              placeholder="Age"
              min="0"
              value={formData.age}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded bg-gray-700 text-white"
            />
          </div>

          {/* Gender */}
          <div className="w-1/2">
            <label htmlFor="gender" className="block text-sm font-medium mb-1">Gender</label>
            <select
              id="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded bg-gray-700 text-white"
            >
              <option value="" disabled>Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>

        {/* Region (Viloyat) */}
        <div>
          <label htmlFor="region" className="block text-sm font-medium mb-1">Viloyat</label>
          <select
            id="region"
            value={formData.region}
            onChange={handleRegionChange}
            required
            className="w-full px-4 py-2 rounded bg-gray-700 text-white"
          >
            <option value="" disabled>Viloyatni tanlang</option>
            {regions.map((el) => (
              <option key={el.label} value={el.value}>{el.label}</option>
            ))}
          </select>
        </div>

        {/* District (Tuman) */}
        <div>
          <label htmlFor="district" className="block text-sm font-medium mb-1">Tuman</label>
          <select
            id="district"
            value={formData.district}
            onChange={handleChange}
            required
            disabled={!selectedRegion}
            className="w-full px-4 py-2 rounded bg-gray-700 text-white"
          >
            <option value="" disabled>Tumanni tanlang</option>
            {(districts[selectedRegion] ?? []).map((el) => (
              <option key={el.label} value={el.value}>{el.label}</option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition duration-300"
        >
          Register
        </button>
      </form>
    </>
  );
}

export default Register;
