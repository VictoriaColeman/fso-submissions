import { useParams, useNavigate } from 'react-router-dom'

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
        <button onClick={handleDelete}>remove</button>
      )
    }
  }

  const likeButton = () => {
    if (user) {
      return (
        <button onClick={() => likeBlog(blog.id)}>like</button>
      )
    }
  }

  return (
    <div>
      <h3>{blog.author}: {blog.title}</h3>
      <a href={blog.url}>{blog.url}</a>
      <div>
        likes <span data-testid="like-count">{blog.likes}</span>
        {likeButton()}
      </div>
      <div>Added by {blog.user.name}</div>
      {removeButton()}
    </div>
  )
}

export default Blog
