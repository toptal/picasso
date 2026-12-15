import type * as ReactModule from 'react'
import type * as ReactDOMServerModule from 'react-dom/server'

import type * as RichTextModule from './RichText'
import type { ASTType } from './types'

// React picks its build from `NODE_ENV` when it's loaded, so each render loads
// its own copy
const renderInProduction = (value: ASTType) => {
  const nodeEnv = process.env.NODE_ENV
  const container = document.createElement('div')

  process.env.NODE_ENV = 'production'

  try {
    jest.isolateModules(() => {
      const React: typeof ReactModule = require('react')
      const ReactDOMServer: typeof ReactDOMServerModule = require('react-dom/server')
      const { RichText }: typeof RichTextModule = require('./RichText')

      // only the development build adds `_store`
      if ('_store' in React.createElement('div')) {
        throw new Error('Expected the production build of React')
      }

      container.innerHTML = ReactDOMServer.renderToStaticMarkup(
        React.createElement(RichText, { value })
      )
    })
  } finally {
    process.env.NODE_ENV = nodeEnv
  }

  return container
}

const renderTag = (tagName: string, properties: Record<string, unknown>) => {
  const container = renderInProduction({
    type: 'root',
    children: [
      {
        type: 'element',
        tagName,
        properties,
        children: [{ type: 'text', value: 'foobar' }],
      },
    ],
  } as ASTType)

  expect(container.querySelector(tagName)).toHaveTextContent('foobar')

  // the outermost element of the tag: `h3` has a wrapping element
  return container.firstElementChild?.firstElementChild as HTMLElement
}

describe('RichText on a production build of React', () => {
  it.each([
    ['p', 'text-md'],
    ['ul', 'list-disc'],
    ['ol', 'list-decimal'],
    ['strong', 'font-semibold'],
    ['em', 'font-inherit-size'],
    ['h3', 'mt-2'],
    ['a', 'text-blue-500'],
  ])(
    'keeps the Picasso and the hast classes on %s',
    (tagName, picassoClass) => {
      const element = renderTag(tagName, { className: ['hast-class'] })

      expect(element).toHaveClass(picassoClass, 'hast-class')
    }
  )

  it('keeps the hast class on a raw tag', () => {
    const element = renderTag('h1', { className: ['hast-class'] })

    expect(element).toHaveClass('hast-class', { exact: true })
  })

  it('drops the hast class on li', () => {
    const element = renderTag('li', { className: ['hast-class'] })

    expect(element).not.toHaveClass('hast-class')
  })

  it.each(['p', 'strong', 'em', 'h3', 'a', 'h1'])(
    'renders a hast style string as an inline style on %s',
    tagName => {
      const element = renderTag(tagName, {
        style: 'color: red; text-align: center',
      })

      expect(element.style.color).toBe('red')
      expect(element.style.textAlign).toBe('center')
    }
  )

  it.each(['ul', 'ol', 'li'])('drops the hast style on %s', tagName => {
    const element = renderTag(tagName, { style: 'color: red' })

    expect(element).not.toHaveAttribute('style')
  })
})
