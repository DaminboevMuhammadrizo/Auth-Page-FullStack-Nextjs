'use client'

import Login from "@/components/Auth/Login";
import Register from "@/components/Auth/Register";
import { useRef } from "react";

function AuthPage() {
  const loginRef = useRef<HTMLDivElement>(null);
  const registerRef = useRef<HTMLDivElement>(null);

  const scrollToLogin = () => {
    loginRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToRegister = () => {
    registerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-gray-900 text-white flex flex-col items-center px-4 py-10 space-y-20">

      {/* LOGIN */}
      <div
        ref={loginRef}
        className="w-full max-w-md h-screen flex justify-center items-center"
      >
        <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full">
          <Login />
          <p className="mt-4 text-center text-sm text-gray-400">
            Don&apos;t have an account?{" "}
            <button
              onClick={scrollToRegister}
              className="text-blue-400 hover:underline"
            >
              Register
            </button>
          </p>
        </div>
      </div>

      {/* REGISTER */}
      <div
        ref={registerRef}
        className="w-full max-w-md h-screen flex justify-center items-center"
      >
        <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full">
          <Register />
          <p className="mt-4 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <button
              onClick={scrollToLogin}
              className="text-blue-400 hover:underline"
            >
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
