import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [jokes, setJokes] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    axios
      .get('/jokes')
      .then(({ data }) => setJokes(Object.values(data)))
      .catch((requestError) => setError(requestError.message))
  }, [])

  return (
    <main>
      <h1>Jokes</h1>
      {error && <p role="alert">Could not load jokes: {error}</p>}
      {jokes.map((joke, index) => (
        <p key={index}>{joke}</p>
      ))}
    </main>
  )
}

export default App
