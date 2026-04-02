import Dashboard from './pages/Dashboard'
import {Routes, Route} from 'react-router-dom'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
const App = () => {
  return (
    <Routes>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup'element={<SignUp/>}/>
    </Routes>
  )
}

export default App