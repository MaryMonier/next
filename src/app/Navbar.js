import Link from 'next/link'
import { signOut } from './auth'


export default function Navbar() {

   async function LOGIN(){
      "use server"
      await signOut({redirectTo:"/"})
    }
  
   
    


  return (
<nav style={{ background: '#1a1a2e', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h1 style={{ color: 'white', margin: 0 }}>MyApp</h1>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link href="/about" style={{ color: 'white', textDecoration: 'none' }}>About Us</Link>
        <Link href="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact Us</Link>
        <Link href="/users" style={{ color: 'white', textDecoration: 'none' }}>Users</Link>
        <Link href="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
        <form action={LOGIN}>
       <button style={{ color: 'white' }}> signout </button>
    </form>
      </div>
    </nav>
  )
}
