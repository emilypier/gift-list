import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { supabase } from '../../supabaseClient'
import {
  Container,
  Typography,
  TextField,
  Alert,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material'

type Profile = {
  id: string
  first_name: string | null
  last_name: string | null
}

type GiftList = {
  id: string
  title: string
  user_id: string
  creator: Profile | null
}

export const Route = createFileRoute('/friendslists/')({
  component: Lists,
})

function Lists() {
  const [lists, setLists] = useState<GiftList[]>([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function loadLists() {
      const [listsResult, profilesResult] = await Promise.all([
        supabase
          .from('gift_lists')
          .select('id, title, user_id')
          .order('created_at'),
        supabase.from('profiles').select('id, first_name, last_name'),
      ])

      if (cancelled) return
      if (listsResult.error) {
        setError(listsResult.error.message)
        return
      }
      if (profilesResult.error) {
        setError(profilesResult.error.message)
        return
      }

      const profilesById = new Map(
        profilesResult.data.map((profile: Profile) => [profile.id, profile]),
      )
      setLists(
        listsResult.data.map((list) => ({
          ...list,
          creator: profilesById.get(list.user_id) ?? null,
        })),
      )
    }

    void loadLists()
    return () => {
      cancelled = true
    }
  }, [version])

  const query = search.trim().toLowerCase()
  const filteredLists = lists.filter((list) => {
    const firstName = list.creator?.first_name?.toLowerCase() ?? ''
    const lastName = list.creator?.last_name?.toLowerCase() ?? ''
    const fullName = `${firstName} ${lastName}`
    return (
      list.title.toLowerCase().includes(query) ||
      list.user_id.toLowerCase().includes(query) ||
      firstName.includes(query) ||
      lastName.includes(query) ||
      fullName.includes(query)
    )
  })

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        Friends' gift lists
      </Typography>
      <TextField
        label="Search by list name or creator name"
        size="small"
        fullWidth
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}
      <List>
        {filteredLists.length === 0 ? (
          <ListItem>
            <ListItemText primary="No lists found" />
          </ListItem>
        ) : (
          filteredLists.map((list) => (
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
                  <Typography variant="body2" color="textSecondary">
                    by{' '}
                    {list.creator?.first_name || list.creator?.last_name
                      ? `${list.creator.first_name ?? ''} ${list.creator.last_name ?? ''}`.trim()
                      : `user ${list.user_id}`}
                  </Typography>
                </ListItemButton>
              </Link>
            </ListItem>
          ))
        )}
      </List>
    </Container>
  )
}
