export default function UserCard({ user }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '10px',
      padding: '20px',
      width: '250px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      background: 'white'
    }}>
      <h2 style={{ color: '#1a1a2e' }}>{user.name}</h2>
      <p>📧 {user.title}</p>
      <p>📞 {user.content}</p>
      <p>🌐 {user.author}</p>
    </div>
  )
}