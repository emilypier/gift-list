import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { supabase } from '../../supabaseClient'
import { Button, Box, Typography, TextField, Container } from '@mui/material'

export const Route = createFileRoute('/account/')({
  component: Account,
})

function Account() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: { preventDefault: () => void }) {
    e.preventDefault()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return setMessage('Please sign in first.')

    const { data, error } = await supabase
      .from('profiles')
      .update({ first_name: firstName.trim(), last_name: lastName.trim() })
      .eq('id', user.id)
      .select()

    if (error) return setMessage(error.message)
    setMessage(data.length ? 'Saved!' : 'No profile found for this user.')
  }

  return (
    <Container
      maxWidth="sm"
      sx={{
        py: 4,
        // border: '1px solid green',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        // mx: 2,
      }}
    >
      <form onSubmit={handleSubmit}>
        <TextField
          placeholder="First name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />
        <TextField
          placeholder="Last name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />
        <Button type="submit" variant="contained">
          Save
        </Button>
        <Typography>{message}</Typography>
      </form>
    </Container>
  )
}
