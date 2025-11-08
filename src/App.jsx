import { useState } from 'react'
import './App.css'
import Login from './components/Auth/Login'
import EmployDashboard from './components/Dashboard/EmployDashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Login /> */}
      <EmployDashboard />
    </>
  )
}

export default App
