import Blog from './Blog'

const BlogList = ({ blogs, user, likeBlog, deleteBlog }) => {

  return (
    <div>
      <h2>Blogs</h2>
      {blogs.map(blog =>
        <Blog
          key={blog.id}
          blog={blog}
          likeBlog={likeBlog}
          deleteBlog={deleteBlog}
          user={user}
        />
      )}
    </div>
  )
}

export default BlogList
