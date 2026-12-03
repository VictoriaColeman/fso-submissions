const lodash = require('lodash')

const dummy = () => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((accum, blog) => accum + blog.likes, 0)
}

const favoriteBlog = (blogs) => {
  let max = 0
  let favorite
  for (let blog of blogs) {
    if (blog.likes > max) {
      max = blog.likes
      favorite = blog
    }
  }
  return favorite
}

const mostBlogs = (blogs) => {
  if (blogs.length > 0) {
    const [author, count] = lodash(blogs)
      .countBy('author')
      .toPairs()
      .maxBy(1)
    return { author: author, blogs: count }
  }
}

const mostLikes = (blogs) => {
  if (blogs.length > 0) {
    const blog = lodash.maxBy(blogs, 'likes')
    return {
      author: blog.author,
      likes: blog.likes
    }
  }
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}
