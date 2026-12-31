import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

describe('<Blog />', () => {
  beforeEach(() => {
    const blog = {
      title: 'My Blog',
      author: 'Jake',
      url: 'www.blogs.com',
      user: {
        name: 'Tim',
        username: 'theTimMan'
      }
    }

    const user = {
      name: 'Tim',
      username: 'theTimMan'
    }

    render(<Blog blog={blog} user={user} />)
  })

  test('renders title', () => {
    const element = screen.queryByText('My Blog')
    expect(element).toBeDefined()
  })

  test('renders author', () => {
    const element = screen.queryByText('Jake')
    expect(element).toBeDefined()
  })

  test('does not render likes', () => {
    const element = screen.queryByText('www.blogs.com')
    expect(element).toBeNull()
  })

  test('does not render likes', () => {
    const element = screen.queryByText('likes')
    expect(element).toBeNull()
  })

  test('shows likes and url when view button is clicked', async () => {
    const user = userEvent.setup()
    const button = screen.getByText('view')
    await user.click(button)
    let element = screen.getByText('www.blogs.com', { exact: false })
    expect(element).toBeDefined()
    element = screen.getByText('likes', { exact: false })
    expect(element).toBeDefined()
  })

})
