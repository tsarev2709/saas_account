import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('Договорились', () => {
  beforeEach(() => {
    window.location.hash = '#/'
  })

  it('показывает лендинг и переключает версию для заказчика', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: /заебались общаться с клиентом/i,
      }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Я заказчик' }))

    expect(
      screen.getByRole('heading', { name: /заебались от подрядчика/i }),
    ).toBeInTheDocument()
  })

  it('открывает внутреннее демо по hash-маршруту', () => {
    window.location.hash = '#/demo'
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Дизайн-система' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Чата нет\. Всё, что здесь происходит/i),
    ).toBeInTheDocument()
  })
})
