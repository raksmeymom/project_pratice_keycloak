// src/app/layout.tsx
import './globals.css'
import { AuthProvider } from '@/src/context/AuthProvider'

export const metadata = {
  title: 'My App',
  description: 'Using NextAuth with Keycloak',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
