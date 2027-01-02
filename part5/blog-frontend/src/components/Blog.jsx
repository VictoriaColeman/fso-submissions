import { useParams, useNavigate } from 'react-router-dom'
import { Box, Card, CardContent, Link, Typography, Button } from '@mui/material'

const Blog = ({ blog, likeBlog, deleteBlog, user }) => {
  const id = useParams().id
  const navigate = useNavigate()

  if (!blog) {
    return null
  }

  const handleDelete = () => {
    if (window.confirm(`Remove ${blog.title} by ${blog.author}`)) {
      deleteBlog(id)
      navigate('/')
    }
  }

  const removeButton = () => {
    if (user && user.name === blog.user.name) {
      return (
        <Button onClick={handleDelete} variant="outlined" size="small" color="error" sx={{ display: 'inline-block', ml: 1 }}>remove</Button>
      )
    }
  }

  const likeButton = () => {
    if (user) {
      return (
        <Button onClick={() => likeBlog(blog.id)} variant="outlined" size="small" sx={{ display: 'inline-block', ml: 1 }}>like</Button>
      )
    }
  }

  return (
    <Card sx={{ m: 2 }}>
      <CardContent>
        <Typography variant="h4" sx={{ m: 1 }}>{blog.title}</Typography>
        <Typography sx={{ m: 1, color: 'text.secondary' }}>by {blog.author}</Typography>
        <Link href={blog.url} variant="body1" sx={{ m: 1 }}>{blog.url}</Link>
        <Typography sx={{ m: 1, color: 'text.secondary' }}>Added by {blog.user.name}</Typography>
        <Box sx={{ m: 1 }}>
          <Typography component="span" sx={{ display: 'inline-block', fontWeight: 'bold' }} data-testid="like-count">{blog.likes}</Typography>
          <Typography component="span" sx={{ display: 'inline-block', ml: .5, fontWeight: 'bold' }}>likes </Typography>
          {likeButton()}
          {removeButton()}
        </Box>
      </CardContent>
    </Card>
  )
}

export default Blog
