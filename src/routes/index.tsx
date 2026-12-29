import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../supabaseClient'
import Auth from '../Auth'
import { Button, Box, Typography } from '@mui/material'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const [session, setSession] = useState<Session | null>(null)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, s) =>
      setSession(s),
    )
    return () => data.subscription.unsubscribe()
  }, [])

  if (!session) return <Auth />

  return (
    <Box sx={{ border: '1px solid red' }}>
      <Typography>Signed in as {session.user.email}</Typography>
      <Button onClick={() => void supabase.auth.signOut()}>Sign out</Button>

      <Button onClick={() => void window.location.assign('/mylists/')}>
        Go to Lists
      </Button>
    </Box>
  )
}
