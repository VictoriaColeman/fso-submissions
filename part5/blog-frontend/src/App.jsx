import { useState, useEffect } from 'react'
import blogService from './services/blogs'
import loginService from './services/login'
import { Container } from '@mui/material'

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
  const [errorMessage, setErrorMessage] = useState(null)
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
      navigate('/')

    } catch {
      setErrorMessage('wrong username or password')
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
    navigate('/')
  }

  const addBlog = async blogObject => {
    const response = await blogService.create(blogObject)
    const blog = await blogService.getBlog(response.id)
    setBlogs(blogs.concat(blog).sort(sortByLikes))
    setNotification(`a new blog ${blogObject.title} by ${blogObject.author} added`)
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

  const deleteBlog = id => {
    blogService.deleteBlog(id).then(() => {
      setBlogs(blogs.filter(b => b.id !== id).sort(sortByLikes))
    })
  }

  const padding = {
    padding: 5
  }

  const match = useMatch('/blogs/:id')

  const blog = match
    ? blogs.find(blog => blog.id === match.params.id)
    : null

  return (
    <Container>
      <div>
        <Link style={padding} to="/">blogs</Link>
        {user && <Link style={padding} to="/create">new blog</Link>}
        {!user && <Link style={padding} to="/login">login</Link>}
        {user && <button onClick={handleLogout}>logout</button>}
      </div>
      <Notification message={errorMessage} type="error" />
      <Notification message={notification} type="notification" />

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
