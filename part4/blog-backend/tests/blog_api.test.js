const { test, after, beforeEach, describe }  = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const helper = require('./test_helper')
const Blog = require('../models/blog')
const bcrypt = require('bcrypt')
const User = require('../models/user')

const api = supertest(app)

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})
  const passwordHash = await bcrypt.hash('sekret', 10)
  const user = new User({ username: 'root', passwordHash })
  await user.save()
  for (let blog of helper.initialBlogs) {
    blog.user = user._id
  }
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
  const users = await User.find({})
  const user = users[0]
  const login = {
    username: 'root',
    password: 'sekret'
  }
  const loginResponse = await api.post('/api/login')
    .send(login)
  const authHeader = { Authorization: `Bearer ${loginResponse.body.token}` }
  const newBlog = {
    title: 'Training for a Half Marathon',
    author: 'Bobby F',
    url: 'www.irunalot.com',
    likes: 2,
    user: user._id
  }
  await api.post('/api/blogs')
    .send(newBlog)
    .set(authHeader)
    .expect(201)
    .expect('Content-Type', /application\/json/)
  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)
  const titles = blogsAtEnd.map(b => b.title)
  assert(titles.includes('Training for a Half Marathon'))
})

test('creation of a blog fails with proper status code if token is absent', async () => {
  const users = await User.find({})
  const user = users[0]
  const newBlog = {
    title: 'Training for a Half Marathon',
    author: 'Bobby F',
    url: 'www.irunalot.com',
    likes: 2,
    user: user._id
  }
  await api.post('/api/blogs')
    .send(newBlog)
    .expect(401)
  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
})

test('if likes missing, default to 0', async () => {
  const users = await User.find({})
  const user = users[0]
  const login = {
    username: 'root',
    password: 'sekret'
  }
  const loginResponse = await api.post('/api/login')
    .send(login)
  const authHeader = { Authorization: `Bearer ${loginResponse.body.token}` }
  const newBlog = {
    title: 'Training for a Half Marathon',
    author: 'Bobby F',
    url: 'www.irunalot.com',
    user: user._id
  }
  const response = await api.post('/api/blogs')
    .send(newBlog)
    .set(authHeader)
  assert.strictEqual(response.body.likes, 0)
})

test('post requests must include title and url', async () => {
  const users = await User.find({})
  const user = users[0]
  const login = {
    username: 'root',
    password: 'sekret'
  }
  const loginResponse = await api.post('/api/login')
    .send(login)
  const authHeader = { Authorization: `Bearer ${loginResponse.body.token}` }
  let newBlog = {
    title: 'Training for a Half Marathon',
    author: 'Bobby F',
    likes: 0,
    user: user._id
  }
  await api.post('/api/blogs')
    .send(newBlog)
    .set(authHeader)
    .expect(400)
  newBlog = {
    author: 'Bobby F',
    url: 'www.irunalot.com',
    likes: 0,
    user: user._id
  }
  await api.post('/api/blogs')
    .send(newBlog)
    .set(authHeader)
    .expect(400)
})

test('a blog can be deleted successfully', async () => {
  const login = {
    username: 'root',
    password: 'sekret'
  }
  const loginResponse = await api.post('/api/login')
    .send(login)
  const authHeader = { Authorization: `Bearer ${loginResponse.body.token}` }
  const startingBlogs = await helper.blogsInDb()
  const validId = startingBlogs[0].id
  await api.delete(`/api/blogs/${validId}`)
    .set(authHeader)
    .expect(204)
  const blogsAtEnd = await helper.blogsInDb()
  assert.notDeepStrictEqual(startingBlogs[0], blogsAtEnd[0])
  assert.strictEqual(startingBlogs.length - 1, blogsAtEnd.length)
})

test('a blog can be updated successfully', async () => {
  const startingBlogs = await helper.blogsInDb()
  const blogToChange = startingBlogs[0]
  const updatedBlog = { ...blogToChange, likes: blogToChange.likes + 1 }
  await api.put(`/api/blogs/${blogToChange.id}`)
    .send(updatedBlog)
    .expect(200)
  const updatedBlogs = await helper.blogsInDb()
  const newBlog = updatedBlogs[0]
  assert.notDeepStrictEqual(blogToChange, newBlog)
})

describe('when there is initially one user in db', () => {

  test('creation succeeds with a fresh username', async () => {
    const usersAtStart = await helper.usersInDb()

    const newUser = {
      username: 'mluukkai',
      name: 'Matti Luukkainen',
      password: 'salainen',
    }

    await api
      .post('/api/users')
      .send(newUser)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1)

    const usernames = usersAtEnd.map(u => u.username)
    assert(usernames.includes(newUser.username))
  })

  test('creation fails with proper statuscode and message if username already taken', async () => {
    const usersAtStart = await helper.usersInDb()

    const newUser = {
      username: 'root',
      name: 'Superuser',
      password: 'salainen',
    }

    const result = await api
      .post('/api/users')
      .send(newUser)
      .expect(400)
      .expect('Content-Type', /application\/json/)

    const usersAtEnd = await helper.usersInDb()
    assert(result.body.error.includes('expected `username` to be unique'))

    assert.strictEqual(usersAtEnd.length, usersAtStart.length)
  })

  test('creation fails if username or password are less than 3 characters', async () => {
    let newUser = {
      username: 'ro',
      name: 'Superuser',
      password: 'salainen',
    }

    await api.post('/api/users')
      .send(newUser)
      .expect(400)

    newUser = {
      username: 'root2',
      name: 'Superuser',
      password: '0',
    }
    await api.post('/api/users')
      .send(newUser)
      .expect(400)
  })
})

after(async () => {
  await mongoose.connection.close()
})
