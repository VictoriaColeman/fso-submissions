import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TextField, Button } from '@mui/material'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const navigate = useNavigate()

  const addBlog = (event) => {
    event.preventDefault()
    createBlog({
      title: title,
      author: author,
      url: url
    })
    navigate('/')
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={addBlog}>
        <div>
          <TextField
            fullWidth
            label="title"
            value={title}
            onChange={({ target }) => setTitle(target.value)}
            size="small"
            margin="dense"
          />
        </div>

        <div>
          <TextField
            fullWidth
            label="author"
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
            size="small"
            margin="dense"
          />
        </div>
        <div>
          <TextField
            fullWidth
            label="url"
            value={url}
            onChange={({ target }) => setUrl(target.value)}
            size="small"
            margin="dense"
          />
        </div>
        <div>
          <Button type="submit" variant="contained" style={{ marginTop: 10 }}>create</Button>
        </div>
      </form>
    </div>
  )
}

export default BlogForm
