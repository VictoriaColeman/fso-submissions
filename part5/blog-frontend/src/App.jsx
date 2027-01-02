import { useState, useEffect } from 'react'
import blogService from './services/blogs'
import loginService from './services/login'
import { Container, AppBar, Toolbar, Button, Typography, Box } from '@mui/material'

import {
  Routes, Route, Link, useMatch, useNavigate
} from 'react-router-dom'

import BlogList from './components/BlogList'
import Notification from './components/Notification'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Blog from './components/Blog'


const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const navigate = useNavigate()

  const sortByLikes = (blog1, blog2) => {
    return blog2.likes - blog1.likes
  }

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const loggedUser = JSON.parse(loggedUserJSON)
      setUser(loggedUser)
      blogService.setToken(loggedUser.token)
    }
  }, [])

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs.sort(sortByLikes))
    )
  }, [])

  const handleLogin = async loginObject => {
    try {
      const newUser = await loginService.login(loginObject)

      window.localStorage.setItem(
        'loggedBlogappUser', JSON.stringify(newUser)
      )
      blogService.setToken(newUser.token)
      setUser(newUser)
      setNotification({ message: `${newUser.name} logged in.`, type: 'success' })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
      navigate('/')

    } catch {
      setNotification({ message: 'wrong username or password', type: 'error' })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
    navigate('/')
    setNotification({ message: 'Successfully logged out.', type: 'success' })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const addBlog = async blogObject => {
    const response = await blogService.create(blogObject)
    const blog = await blogService.getBlog(response.id)
    setBlogs(blogs.concat(blog).sort(sortByLikes))
    setNotification({ message: `A new blog ${blogObject.title} by ${blogObject.author} added!`, type: 'success' })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const likeBlog = id => {
    const blog = blogs.find(b => b.id === id)
    const changedBlog = { ...blog, likes: blog.likes + 1 }
    blogService
      .update(id, changedBlog)
      .then(() => {
        setBlogs(blogs.map(blog => blog.id === id ? changedBlog : blog).sort(sortByLikes))
      })
  }

  const deleteBlog = async id => {
    const blog = blogs.find(b => b.id === id)
    await blogService.deleteBlog(id)
    setBlogs(blogs.filter(b => b.id !== id).sort(sortByLikes))
    setNotification({ message: `${blog.title} by ${blog.author} deleted.`, type: 'info' })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }

  const match = useMatch('/blogs/:id')

  const blog = match
    ? blogs.find(blog => blog.id === match.params.id)
    : null

  return (
    <Container>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h5" component="div" sx={{ flexGrow: 1 }}>
            Blog App
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button color="inherit" component={Link} to="/" sx={style}>blogs</Button>
            {user && <Button color="inherit" component={Link} to="/create" sx={style}>new blog</Button>}
            {!user && <Button color="inherit" component={Link} to="/login" sx={style}>login</Button>}
            {user && <Button color="inherit" onClick={handleLogout} sx={style}>logout</Button>}
          </Box>
        </Toolbar>
      </AppBar>
      <Notification notification={notification} />

      <Routes>
        <Route path="/" element={
          <BlogList blogs={blogs} />
        } />
        <Route path="/login" element={
          <LoginForm handleLogin={handleLogin} />
        } />
        <Route path="/blogs/:id" element={
          <Blog
            blog={blog}
            likeBlog={likeBlog}
            deleteBlog={deleteBlog}
            user={user}
          />
        } />
        <Route path="/create" element={
          <BlogForm createBlog={addBlog}/>
        } />
      </Routes>
    </Container>
  )
}

export default App
