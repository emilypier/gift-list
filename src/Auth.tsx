import { useState } from 'react'
import { Button, Input, Typography, Box } from '@mui/material'
import type { FormEvent } from 'react'
import { supabase } from './supabaseClient'

export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function signIn(e: FormEvent) {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) setMessage(error.message)
  }

  async function signUp() {
    const { error } = await supabase.auth.signUp({ email, password })
    setMessage(error ? error.message : 'Check your email to confirm.')
  }

  return (
    <Box
      sx={{
        border: '1px solid red',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        width: 300,
        margin: 'auto',
        mt: 5,
      }}
    >
      <form onSubmit={signIn}>
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit" variant="contained">
          Sign in
        </Button>
        <Button type="button" variant="contained" onClick={signUp}>
          Sign up
        </Button>
        <Typography>{message}</Typography>
      </form>
    </Box>
  )
}
