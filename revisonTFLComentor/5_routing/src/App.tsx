import { BrowserRouter, Routes, Route ,Link} from 'react-router-dom'
import './App.css'
import Home from './components/home'
import About from './components/about'
import Contact from './components/contact'
import Profile from './components/profile'
import Dashboard from './components/dashboard'
import Reports from './components/Reports'
import Settings from './components/Settings'

function App() {

  return (
    <>
    
       <BrowserRouter>
       <nav>
      <Link to="/">Home</Link>  {"|"}
      <Link to="/about">About</Link>  {"|"}
      <Link to="/contact">Contact</Link>  {"|"}
      <Link to="/profile/sanika">profile</Link>  {"|"}
      <Link to="/dashboard">DashBoard</Link>  {"|"}
      <hr/>
    </nav>
       <Routes>
        <Route path="/" element={<Home/>}/> {}
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/profile/:username" element={<Profile/>}/>   {/* dynamic routing */}
        <Route path="/dashboard" element={<Dashboard/>}>
        <Route path="reports" element={<Reports/>}/>
        <Route path="settings" element={<Settings/>}/>
        </Route>
       </Routes>
       </BrowserRouter>
    </>
  )
}

export default App
