import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div>
      <h1>Ecommerce App</h1>

       <SignedOut>
        <SignInButton mode='modal' />
      </SignedOut>
      <SignedIn mode="modal">
        <UserButton />
      </SignedIn>
     </div>
    </>
  )
}

export default App
