import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

async function dodaj(user, przedmiot, ocena) {
  await user.type(screen.getByLabelText('Przedmiot'), przedmiot)
  await user.type(screen.getByLabelText('Ocena'), String(ocena))
  await user.click(screen.getByRole('button', { name: 'Dodaj' }))
}

afterEach(() => vi.restoreAllMocks())

describe('App', () => {
  it('pokazuje brak ocen', () => {
    render(<App />)
    expect(screen.getByText('Brak ocen')).toBeInTheDocument()
  })
  it('liczy średnią po dodaniu i usunięciu', async () => {
    const user = userEvent.setup()
    render(<App />)
    await dodaj(user, 'Matematyka', 5)
    await dodaj(user, 'Fizyka', 4)
    expect(screen.getByText('Średnia: 4.50')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /usuń fizyka/i }))
    expect(screen.getByText('Średnia: 5.00')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /usuń matematyka/i }))
    expect(screen.getByText('Brak ocen')).toBeInTheDocument()
  })
  it('filtruje oceny', async () => {
    const user = userEvent.setup()
    render(<App />)
    await dodaj(user, 'Matematyka', 5)
    await dodaj(user, 'Fizyka', 3)
    await user.selectOptions(screen.getByLabelText('Filtr'), 'Fizyka')
    const lista = screen.getByRole('list', { name: 'Lista ocen' })
    expect(within(lista).getAllByRole('listitem')).toHaveLength(1)
    expect(within(lista).getByText(/fizyka/i, { selector: 'li' })).toBeInTheDocument()
    expect(screen.getByText('Średnia: 3.00')).toBeInTheDocument()
  })
  it('wczytuje dane', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => [{ subject: 'Chemia', grade: 5 }] })
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /wczytaj przykładowe oceny/i }))
    expect(await screen.findByText(/chemia/i, { selector: 'li' })).toBeInTheDocument()
    expect(screen.getByText('Średnia: 5.00')).toBeInTheDocument()
  })
  it('obsługuje błąd sieci', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('network'))
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /wczytaj przykładowe oceny/i }))
    expect(await screen.findByText('Nie udało się pobrać danych')).toBeInTheDocument()
    expect(screen.queryByText('Ładowanie…')).not.toBeInTheDocument()
    expect(screen.getByText('Brak ocen')).toBeInTheDocument()
  })
  it('obsługuje błąd HTTP', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 500 })
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /wczytaj przykładowe oceny/i }))
    expect(await screen.findByText('Nie udało się pobrać danych')).toBeInTheDocument()
  })
})
