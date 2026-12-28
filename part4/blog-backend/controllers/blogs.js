const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const userExtractor = require('../utils/middleware').userExtractor



blogsRouter.get('/', async (request, response) => {
  const blogs = await Blog
    .find({}).populate('user', { username: 1, name: 1 })
  response.json(blogs)
})

blogsRouter.post('/', userExtractor, async (request, response) => {
  try {
    const body = request.body
    const user = request.user

    const blog = new Blog({
      title: body.title,
      author: body.author,
      url: body.url,
      likes: body.likes || 0,
      user: user._id
    })

    const savedBlog = await blog.save()
    user.blogs = user.blogs.concat(savedBlog._id)
    await user.save()

    response.status(201).json(savedBlog)
  } catch (err) {
    if (err.name === 'ValidationError') {
      response.status(400).json({ error: err.message })
    }
  }
})

blogsRouter.delete('/:id', userExtractor, async (request, response) => {
  const user = request.user
  const blog = await Blog.findById(request.params.id)

  if (!blog) {
    return response.status(400).json({ error: 'invalid delete request' })
  }

  if (blog.user.toString() === user._id.toString()) {
    console.log('deleting')
    await Blog.findByIdAndDelete(request.params.id)
    response.status(204).end()
  }

})

blogsRouter.put('/:id', async (request, response) => {
  const { title, author, url, likes } = request.body

  const blog = await Blog.findById(request.params.id)
  if (!blog) {
    response.status(404).end()
  } else {
    blog.title = title || blog.title
    blog.author = author || blog.author
    blog.url = url || blog.url
    blog.likes = likes || blog.likes
    await blog.save()
    response.json(blog)
  }
})


module.exports = blogsRouter
