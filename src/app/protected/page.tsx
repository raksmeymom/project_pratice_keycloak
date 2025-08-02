'use client'

import { useSession } from 'next-auth/react'

export default function ProtectedPage() {
  const { data: session } = useSession()

  if (!session) return <p>Please login first.</p>
  return <p>Welcome {session.user?.name}!</p>
}
