const { test, after, beforeEach }  = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const helper = require('./test_helper')
const Blog = require('../models/blog')

const api = supertest(app)

beforeEach(async () => {
  Blog.deleteMany({})
  Blog.insertMany(helper.initialBlogs)
})

test('the correct number of blogs is returned', async () => {
  const response = await api.get('/api/blogs')
  assert.strictEqual(response.body.length, helper.initialBlogs.length)
})


after(async () => {
  await mongoose.connection.close()
})
