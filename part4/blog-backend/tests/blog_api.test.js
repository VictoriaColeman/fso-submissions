const { test, after, beforeEach }  = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const helper = require('./test_helper')
const Blog = require('../models/blog')

const api = supertest(app)

beforeEach(async () => {
  await Blog.deleteMany({})
  await Blog.insertMany(helper.initialBlogs)
})

test('the correct number of blogs is returned', async () => {
  const response = await api.get('/api/blogs')
  assert.strictEqual(response.body.length, helper.initialBlogs.length)
})

test('the id property is correctly labeled', async () => {
  const blogs = Blog.find({ id: { $exists: true } })
  assert(blogs.length !== 0)

})

// test('a valid blog can be added', async () => {
//   const newBlog = new Blog({
//     title: 'Training for a Half Marathon',
//     author: 'Bobby F',
//     url: 'www.irunalot.com',
//     likes: 2,
//   })
// })


after(async () => {
  await mongoose.connection.close()
})
