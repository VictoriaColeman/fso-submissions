const Blog = require('../models/blog')

const initialBlogs = [
  {
    title: 'How to cook',
    author: 'Mary P',
    url: 'www.thebadcook.com',
    likes: 146,
  },
  {
    title: 'My Cat\'s Antics',
    author: 'Penny W',
    url: 'www.catlady.com',
    likes: 578,
  }
]

const blogsInDb = async () => {
  const blogs = await Blog.find({})
  return blogs.map(blog => blog.toJSON())
}

module.exports = {
  initialBlogs, blogsInDb
}
