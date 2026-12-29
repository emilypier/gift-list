import {
  Box,
  List,
  Typography,
  ListItem,
  ListItemButton,
  ListItemText,
  Link as MuiLink,
  ListItemIcon,
  Alert,
} from '@mui/material'
import { createFileRoute, notFound, Link } from '@tanstack/react-router'
import { supabase } from '../../supabaseClient'
import CheckBoxIcon from '@mui/icons-material/CheckBox'
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank'
import { useEffect, useState } from 'react'
import type { Item } from '../../models/itemModel'

type GiftList = {
  id: string
  title: string
}

export const Route = createFileRoute('/friendslists/$listId')({
  loader: async ({ params }): Promise<GiftList> => {
    const { data, error } = await supabase
      .from('gift_lists')
      .select('id, title')
      .eq('id', params.listId)
      .maybeSingle()

    if (error) throw new Error(error.message)
    if (!data) throw notFound()
    return data
  },
  component: ListPage,
  errorComponent: ({ error }) => (
    <p>{error instanceof Error ? error.message : String(error)}</p>
  ),
  notFoundComponent: () => <p>List not found</p>,
})

function ListPage() {
  const list = Route.useLoaderData()
  const [giftItems, setGiftItems] = useState<Item[]>([])
  const [itemsError, setItemsError] = useState<string | null>(null)
  const [checked, setChecked] = useState<number[]>([])

  const handleToggle = (value: number) => () => {
    setChecked((current) =>
      current.includes(value)
        ? current.filter((itemId) => itemId !== value)
        : [...current, value],
    )
  }

  useEffect(() => {
    let cancelled = false

    const fetchGiftItems = async () => {
      const { data, error } = await supabase
        .from('gift_item')
        .select('id, name, link')
        .eq('gift_list_id', list.id)

      if (cancelled) return
      if (error) {
        setItemsError(error.message)
        return
      }

      setGiftItems(data)
    }

    void fetchGiftItems()
    return () => {
      cancelled = true
    }
  }, [list.id])

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 3, bgcolor: 'background.paper' }}>
      <Link to="/mylists">Back to lists</Link>
      <Typography variant="h4" component="h1" sx={{ mt: 2 }}>
        {list.title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        List ID: {list.id}
      </Typography>

      {itemsError && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {itemsError}
        </Alert>
      )}

      <List>
        {giftItems.map((item) => {
          const value = item.id
          const isChecked = checked.includes(value)
          const SelectionIcon = isChecked
            ? CheckBoxIcon
            : CheckBoxOutlineBlankIcon

          return (
            <ListItem key={item.id} divider disablePadding>
              <ListItemButton
                role="checkbox"
                aria-checked={isChecked}
                aria-labelledby={String(item.id)}
                onClick={handleToggle(value)}
                dense
              >
                <ListItemIcon>
                  <SelectionIcon
                    sx={{
                      color: isChecked ? 'primary.main' : 'text.secondary',
                      padding: '9px',
                      marginLeft: '-12px',
                      boxSizing: 'content-box',
                    }}
                  />
                </ListItemIcon>

                <ListItemText id={String(item.id)} primary={item.name} />

                {item.link && (
                  <MuiLink href={item.link} sx={{ fontSize: '12px' }}>
                    Link
                  </MuiLink>
                )}
              </ListItemButton>
            </ListItem>
          )
        })}
      </List>
    </Box>
  )
}
