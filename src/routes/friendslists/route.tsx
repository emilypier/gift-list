import { Header } from '#/components/header'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/friendslists')({
  component: ListsLayout,
})

function ListsLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  )
}
