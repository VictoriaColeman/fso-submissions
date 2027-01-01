const loginWith = async (page, username, password) => {
  await page.getByRole('link', { name: 'login' }).click()
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'login' }).click()
}

const createBlog = async (page, title, author, url) => {
  await page.getByRole('link', { name: 'new blog' }).click()
  await page.getByRole('textbox', { name: 'title:' }).fill(title)
  await page.getByRole('textbox', { name: 'author:' }).fill(author)
  await page.getByRole('textbox', { name: 'url:' }).fill(url)
  await page.getByRole('button', { name: 'create' }).click()
  await page.getByRole('link', { name: `${title} by ${author}` }).waitFor()
}

const waitForLikeCount = async (page, blogTitle, count) => {
  await page
    .getByTestId('blog-div')
    .filter({ hasText: blogTitle })
    .getByTestId('like-count')
    .filter({ hasText: count })
    .waitFor()
}

export { loginWith, createBlog, waitForLikeCount }
