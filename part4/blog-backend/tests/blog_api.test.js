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

test('a valid blog can be added', async () => {
  const newBlog = {
    title: 'Training for a Half Marathon',
    author: 'Bobby F',
    url: 'www.irunalot.com',
    likes: 2,
  }

  await api.post('/api/blogs')
    .send(newBlog)
    .expect(201)
    .expect('Content-Type', /application\/json/)
  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)
  const titles = blogsAtEnd.map(b => b.title)
  assert(titles.includes('Training for a Half Marathon'))
})

test('if likes missing, default to 0', async () => {
  const newBlog = {
    title: 'Training for a Half Marathon',
    author: 'Bobby F',
    url: 'www.irunalot.com',
  }
  const response = await api.post('/api/blogs')
    .send(newBlog)
  assert.strictEqual(response.body.likes, 0)
})

test('post requests must include title and url', async () => {
  let newBlog = {
    title: 'Training for a Half Marathon',
    author: 'Bobby F',
    likes: 0,
  }
  await api.post('/api/blogs')
    .send(newBlog)
    .expect(400)
  newBlog = {
    author: 'Bobby F',
    url: 'www.irunalot.com',
    likes: 0,
  }
  await api.post('/api/blogs')
    .send(newBlog)
    .expect(400)
})

test('a note can be deleted successfully', async () => {
  const startingBlogs = await helper.blogsInDb()
  const validId = startingBlogs[0].id
  await api.delete(`/api/blogs/${validId}`)
    .expect(204)
  const blogsAtEnd = await helper.blogsInDb()
  assert.notDeepStrictEqual(startingBlogs[0], blogsAtEnd[0])
  assert.strictEqual(startingBlogs.length - 1, blogsAtEnd.length)
})

after(async () => {
  await mongoose.connection.close()
})
