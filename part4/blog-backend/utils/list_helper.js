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

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog
}
