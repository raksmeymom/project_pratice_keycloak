
"use client";

import { signIn } from "next-auth/react";
import { FaGithub, FaGoogle, FaFacebookF, FaKeycdn } from "react-icons/fa";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-white px-4">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-sm space-y-6">
        <h1 className="text-3xl font-extrabold text-center text-blue-700">
          Login to your account
        </h1>
        <div className="flex flex-col gap-3">
          <button
            onClick={() => signIn("keycloak")}
            className="flex items-center gap-3 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg font-semibold transition duration-200"
          >
            <FaKeycdn size={20} />
            Login with Keycloak
          </button>
          <button
            onClick={() => signIn("github")}
            className="flex items-center gap-3 bg-gray-800 hover:bg-gray-900 text-white py-2 px-4 rounded-lg font-semibold transition duration-200"
          >
            <FaGithub size={20} />
            Login with GitHub
          </button>
          <button
            onClick={() => signIn("google")}
            className="flex items-center gap-3 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg font-semibold transition duration-200"
          >
            <FaGoogle size={20} />
            Login with Google
          </button>
          <button
            onClick={() => signIn("facebook")}
            className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition duration-200"
          >
            <FaFacebookF size={20} />
            Login with Facebook
          </button>
        </div>
      </div>
    </div>
  );
}
