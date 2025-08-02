// src/components/LoginForm.tsx
'use client'

import { signIn } from 'next-auth/react'

export default function LoginForm() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 bg-gray-100">
      <h1 className="text-2xl font-semibold">Welcome to the App</h1>

      <button
        onClick={() => signIn('keycloak')}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Login with Keycloak
      </button>

      <button
        onClick={() => signIn('google')}
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Login with Google
      </button>

      <button
        onClick={() => signIn('github')}
        className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900"
      >
        Login with GitHub
      </button>

      <button
        onClick={() => signIn('facebook')}
        className="px-4 py-2 bg-blue-800 text-white rounded hover:bg-blue-900"
      >
        Login with Facebook
      </button>
    </div>
  )
}
