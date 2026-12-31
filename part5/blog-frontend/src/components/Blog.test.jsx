import { render, screen } from '@testing-library/react'
import Blog from './Blog'

describe('<Blog />', () => {
  beforeEach(() => {
    const blog = {
      title: 'My Blog',
      author: 'Jake',
      url: 'www.blogs.com'
    }

    render(<Blog blog={blog} />)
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

})
