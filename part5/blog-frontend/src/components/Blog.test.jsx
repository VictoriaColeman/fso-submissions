import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Blog from './Blog'

describe('<Blog />', () => {
  const blog = {
    title: 'My Blog',
    author: 'Jake',
    url: 'www.blogs.com',
    user: {
      name: 'Tim',
      username: 'theTimMan'
    }
  }

  const blogCreator = {
    name: 'Tim',
    username: 'theTimMan'
  }
  const otherUser= {
    name: 'Mochi',
    username: 'theBestCat'
  }

  const mockLikeHandler = vi.fn()

  const renderBlog = loggedUser => {
    render(<Blog blog={blog} user={loggedUser} likeBlog={mockLikeHandler} />, { wrapper: BrowserRouter })
  }

  test('blog information and number of likes are shown to unauthenticated users', () => {
    renderBlog(null)
    expect(screen.queryByText('My Blog')).toBeDefined()
    expect(screen.queryByText('Jake')).toBeDefined()
    expect(screen.queryByText('www.blogs.com')).toBeDefined()
    expect(screen.getByTestId('like-count')).toBeDefined()
  })

  test('remove and like buttons are not shown to unauthenticated users', () => {
    renderBlog(null)
    expect(screen.queryByRole('button', { name: 'like' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
  })

  test('authenticated users are shown the like button for other user\'s blogs', () => {
    renderBlog(otherUser)
    expect(screen.queryByRole('button', { name: 'like' })).toBeDefined()
  })

  test('a blog\'s creator is shown the delete button', () => {
    renderBlog(blogCreator)
    expect(screen.queryByRole('button', { name: 'remove' })).toBeDefined()
  })

})
