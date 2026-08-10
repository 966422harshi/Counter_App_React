import { useState } from 'react'
import './App.css'
import Buttons from './components/Buttons'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
  <div className="card text-center shadow-lg border-0 rounded-4" style={{ width: "420px" }}>
    <div className="card-header text-white text-center py-3 rounded-top-4">
       Counter App
    </div>
    <div className="card-body">
      <h1 className="display-3 fw-bold">{count}</h1>
      <Buttons countVal={count} setCountProp={setCount}/>
   </div>
</div> 
</div>
    </>
  )
}

export default App
