import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

test('<BlogForm /> calls createBlog handler with the correct input when "create" button is clicked', async () => {
  const createBlog = vi.fn()
  const user = userEvent.setup()

  render(<BlogForm createBlog={createBlog} />)
  const titleInput = screen.getByLabelText('title:')
  const authorInput = screen.getByLabelText('author:')
  const urlInput = screen.getByLabelText('url:')
  const createButton = screen.getByText('create')

  await user.type(titleInput, 'My Blog')
  await user.type(authorInput, 'Jake')
  await user.type(urlInput, 'www.blogs.com')
  await user.click(createButton)

  expect(createBlog.mock.calls).toHaveLength(1)
  expect(createBlog.mock.calls[0][0].title).toBe('My Blog')
  expect(createBlog.mock.calls[0][0].author).toBe('Jake')
  expect(createBlog.mock.calls[0][0].url).toBe('www.blogs.com')
})
