import { Header } from '#/components/header'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/mylists')({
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
