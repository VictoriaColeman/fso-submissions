import { useState } from 'react'

const Blog = ({ blog, likeBlog, deleteBlog, user }) => {
  const [showDetails, setShowDetails] = useState(false)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const toggleDetails = () => {
    setShowDetails(!showDetails)
  }

  const removeButton = () => {
    if (user && user.name === blog.user.name) {
      return (
        <button onClick={() => deleteBlog(blog)}>remove</button>
      )
    }
  }

  const details = () => (
    <>
      <div>{blog.url}</div>
      <div>
        likes <span data-testid="like-count">{blog.likes}</span>
        <button onClick={() => likeBlog(blog.id)}>like</button>
      </div>
      <div>{blog.user.name}</div>
      {removeButton()}
    </>
  )

  return (
    <div style={blogStyle} data-testid="blog-div">
      <span data-testid="blog-heading">{blog.title} {blog.author}</span>
      <button onClick={toggleDetails}>{showDetails ? 'hide' : 'view'}</button>
      {showDetails && details()}
    </div>
  )
}

export default Blog
