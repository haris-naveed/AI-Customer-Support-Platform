"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    try {
      setLoading(true);

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      router.push("/dashboard");
    } catch (error) {
      console.log(error);
      alert("Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6">

      {/* Background Glow Effects */}
      <div className="absolute left-[-100px] top-[-100px] h-72 w-72 rounded-full bg-purple-600 blur-[120px] opacity-30"></div>

      <div className="absolute right-[-100px] bottom-[-100px] h-72 w-72 rounded-full bg-blue-600 blur-[120px] opacity-30"></div>

      {/* Card */}
      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl p-8">

        {/* Logo / Header */}
        <div className="mb-8 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 text-2xl font-bold text-white shadow-lg">
            A
          </div>

          <h1 className="text-3xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Sign in to access your dashboard
          </p>

        </div>

        {/* Inputs */}
        <div className="space-y-5">

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="
                w-full rounded-xl
                border border-white/10
                bg-white/5
                px-4 py-3
                text-white
                outline-none
                transition
                focus:border-purple-500
                focus:ring-2
                focus:ring-purple-500/30
              "
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>

            <label className="mb-2 block text-sm text-gray-300">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              className="
                w-full rounded-xl
                border border-white/10
                bg-white/5
                px-4 py-3
                text-white
                outline-none
                transition
                focus:border-purple-500
                focus:ring-2
                focus:ring-purple-500/30
              "
              onChange={(e) => setPassword(e.target.value)}
            />

          </div>

          <button
            onClick={login}
            disabled={loading}
            className="
              w-full rounded-xl
              bg-gradient-to-r
              from-purple-600
              to-blue-600
              py-3
              font-semibold
              text-white
              transition
              hover:scale-[1.02]
              active:scale-[0.98]
              disabled:opacity-60
            "
          >
            {loading ? "Signing In..." : "Login"}
          </button>

        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-400">
          Secure admin access
        </div>

      </div>

    </div>
  );
}