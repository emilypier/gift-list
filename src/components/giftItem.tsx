import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material'
import CheckBoxIcon from '@mui/icons-material/CheckBox'
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank'
import type { Item } from '#/models/itemModel'

interface IGiftItem {
  item: Item
  handleToggle: (id: number) => () => void
  labelId: string
  labelValue: string
  isChecked: boolean
}

export function GiftItem(props: IGiftItem) {
  return (
    <ListItem key={props.item.id} disablePadding>
      <ListItemButton
        role="checkbox"
        aria-checked={props.isChecked}
        aria-labelledby={props.labelId}
        onClick={props.handleToggle(props.item.id)}
        dense
      >
        <ListItemIcon>
          {props.isChecked ? (
            <CheckBoxIcon
              sx={{
                // color: props.isChecked ? 'primary.main' : 'text.secondary',
                padding: '9px',
                marginLeft: '-12px',
                boxSizing: 'content-box',
              }}
            />
          ) : (
            <CheckBoxOutlineBlankIcon
              sx={{
                // color: props.isChecked ? 'primary.main' : 'text.secondary',
                padding: '9px',
                marginLeft: '-12px',
                boxSizing: 'content-box',
              }}
            />
          )}
        </ListItemIcon>
        <ListItemText id={props.labelId} primary={props.labelValue} />
      </ListItemButton>
    </ListItem>
  )
}
