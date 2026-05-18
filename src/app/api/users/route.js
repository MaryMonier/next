import { users } from '../../data/users'

export async function GET() {
  return Response.json(users)
}

export async function POST(request) {
  const body = await request.json()
  const newUser = { id: users.length + 1, ...body }
  users.push(newUser)
  return Response.json(newUser, { status: 201 })
}

export async function DELETE(request) {
  const body = await request.json()
  const index = users.findIndex(u => u.id === body.id)
  if (index !== -1) {
    users.splice(index, 1)
  }
  return Response.json({ message: 'Deleted successfully' })
}