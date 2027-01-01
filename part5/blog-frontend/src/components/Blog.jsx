const Blog = ({ blog, likeBlog, deleteBlog, user }) => {

  const removeButton = () => {
    if (user && user.name === blog.user.name) {
      return (
        <button onClick={() => deleteBlog(blog)}>remove</button>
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
