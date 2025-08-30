import {BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Posts from './pages/Posts'
import Users from './pages/Users';
import Login from './pages/Login';
import Signup from './pages/Signup'
import ThemeToggle from './components/ThemeToggle';
import './App.css'
import WindowSizeInfo from './components/WindowSizeInfo';

function App() {
  return (
    <Router>
      <nav>
        <Link to='/'>Posts</Link>
        <Link to='/users'>Users</Link>
        <Link to='/login'>Login</Link>
        <Link to='/signup'>Signup</Link>
      </nav>
      <ThemeToggle/>
      <WindowSizeInfo/>
      <Routes>
        <Route path='/' element={<Posts/>}/>
        <Route path='/users' element={<Users/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
      </Routes>
    </Router>
  )
}

export default App