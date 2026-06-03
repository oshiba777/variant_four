import { useState } from 'react';
import Grid from './components/Grid';
import Header from './components/Header';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Grid/>
    </>
  )
}

export default App
