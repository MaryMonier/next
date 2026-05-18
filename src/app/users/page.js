'use client'
import { useState, useEffect } from 'react'
import UserCard from '../UserCard'

export default function UsersPage() {
  const [users, setUsers] = useState([])

  // جيبي البيانات من API لما الصفحة تفتح
  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  async function addUser(e) {
    e.preventDefault()
    const formData = new FormData(e.target)
    
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
      })
    })
    
    const newUser = await res.json()
    setUsers([...users, newUser])  // ← بتضيفي الـ user الجديد للـ state
    e.target.reset()
  }

  return (
    <div style={{ padding: '40px' }}>
      <h1>Users</h1>

      <form onSubmit={addUser} style={{ marginBottom: '40px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input name="name" placeholder="Name" required style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ddd' }}/>
        <input name="email" placeholder="Email" required style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ddd' }}/>
        <input name="phone" placeholder="Phone" style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ddd' }}/>
        <button type="submit" style={{ padding: '8px 20px', background: '#1a1a2e', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
          Add User
        </button>
      </form>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  )
}