import { useState } from 'react'

const Blog = ({ blog, likeBlog }) => {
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

  const details = () => (
    <div>
      {blog.url}<br/>
      likes {blog.likes}
      <button onClick={() => likeBlog(blog.id)}>like</button><br/>
      {blog.user.name}
    </div>
  )

  return (
    <div style={blogStyle}>
      <div>
        {blog.title} {blog.author}
        <button onClick={toggleDetails}>{showDetails ? 'hide' : 'view'}</button>
        {showDetails && details()}
      </div>

    </div>
  )
}

export default Blog
