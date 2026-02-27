import { useState } from 'react'
import './App.css'
import FormContac from './componentes/FormContac'

const App = () => {
  const [users, setUsers] = useState();

  return (
    <>
      <div className='App'>
        <FormContac/>
      </div>
    </>
  )
}

export default App;
