import { useState } from "react"

function App() {

  const [count, setCount] = useState(0)

  return (
      <div>
        <h1>Contador de curtidas</h1>
        <p>Total: {count}</p>
        <button onClick={() => {setCount(count+ 1)}}>Curtir</button>
      </div>
  )
}

export default App
