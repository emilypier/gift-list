import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import Auth from './Auth.tsx'
import type { Session } from '@supabase/supabase-js'
import { Button, Typography } from '@mui/material'

export default function App() {
  const [session, setSession] = useState<Session | null>(null)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, s) =>
      setSession(s),
    )
    return () => data.subscription.unsubscribe()
  }, [])

  if (!session) return <Auth />

  return (
    <>
      <Typography>Signed in as {session.user.email}</Typography>
      <Button onClick={() => supabase.auth.signOut()} variant="contained">
        Sign out
      </Button>
    </>
  )
}
