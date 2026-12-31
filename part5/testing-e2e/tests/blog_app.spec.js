const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog, viewDetails } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen'
      }
    })
    await request.post('/api/users', {
      data: {
        name: 'Mochi',
        username: 'babyAngel',
        password: 'thebestcat'
      }
    })

    await page.goto('/')
  })

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByText('username')).toBeVisible()
    await expect(page.getByText('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
      await expect(page.getByText('Matti Luukkainen logged in')).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'My Cat\'s Antics', 'Penny Lane', 'www.catlady.com')
      await expect(page.getByText('My Cat\'s Antics Penny Lane')).toBeVisible()
    })
    describe('and one blog exists', () => {
      beforeEach(async ({ page }) => {
        await createBlog(page, 'My Cat\'s Antics', 'Penny Lane', 'www.catlady.com')
      })
      test('a blog can be liked', async ({ page }) => {
        await viewDetails(page)
        await expect(page.getByText('0'), { exact: false }).toBeVisible()
        await page.getByRole('button', { name: 'like' }).click()
        await page.pause()
        await expect(page.getByText('1'), { exact: false }).toBeVisible()
      })
      test('the user who created a blog can delete it', async ({ page }) => {
        await viewDetails(page)
        page.on('dialog', dialog => dialog.accept())
        await page.getByRole('button', { name: 'remove' }).click()
        await expect(page.getByText('My Cat\'s Antics Penny Lane')).not.toBeVisible()
      })
    })
  })

  test('a user does not see the delete button for another user\'s post', async ({ page }) => {
    await loginWith(page, 'mluukkai', 'salainen')
    await createBlog(page, 'My Cat\'s Antics', 'Penny Lane', 'www.catlady.com')
    await page.getByRole('button', { name: 'logout' }).click()
    await loginWith(page, 'babyAngel', 'thebestcat')
    await page.pause()
    await viewDetails(page)
    await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
  })
})
