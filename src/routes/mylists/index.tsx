import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { supabase } from '../../supabaseClient'
import {
  Container,
  Typography,
  Stack,
  TextField,
  Button,
  Alert,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material'

type GiftList = { id: string; title: string }

export const Route = createFileRoute('/mylists/')({
  component: Lists,
})

function Lists() {
  const [lists, setLists] = useState<GiftList[]>([])
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)

  useEffect(() => {
    void supabase
      .from('gift_lists')
      .select('id, title')
      .order('created_at')
      .then(
        ({
          data,
          error,
        }: {
          data: GiftList[] | null
          error: { message: string } | null
        }) => {
          if (error) setError(error.message)
          else setLists(data ?? [])
        },
      )
  }, [version])

  async function addList() {
    if (!title.trim()) return
    const { error } = await supabase
      .from('gift_lists')
      .insert({ title: title.trim() })
    if (error) return setError(error.message)
    setTitle('')
    setError('')
    setVersion((v) => v + 1)
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        My gift lists
      </Typography>
      <Stack direction="row" spacing={1}>
        <TextField
          label="New list name"
          size="small"
          fullWidth
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Button variant="contained" onClick={() => void addList()}>
          Add
        </Button>
      </Stack>
      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}
      <List>
        {lists.map((list) => (
          <ListItem key={list.id} divider disablePadding>
            <Link
              to="/mylists/$listId"
              params={{ listId: list.id }}
              style={{
                display: 'block',
                width: '100%',
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              <ListItemButton>
                <ListItemText primary={list.title} />
              </ListItemButton>
            </Link>
          </ListItem>
        ))}
      </List>
    </Container>
  )
}
