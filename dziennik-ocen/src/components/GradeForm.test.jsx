import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import GradeForm from './GradeForm'

async function wypelnij(user, przedmiot, ocena) {
  if (przedmiot) await user.type(screen.getByLabelText('Przedmiot'), przedmiot)
  if (ocena) await user.type(screen.getByLabelText('Ocena'), ocena)
  await user.click(screen.getByRole('button', { name: 'Dodaj' }))
}

describe('GradeForm', () => {
  it('dodaje ocenę i czyści pola', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<GradeForm onAdd={onAdd} />)
    await wypelnij(user, 'Fizyka', '5')
    expect(onAdd).toHaveBeenCalledTimes(1)
    expect(onAdd).toHaveBeenCalledWith({ subject: 'Fizyka', grade: 5 })
    expect(screen.getByLabelText('Przedmiot')).toHaveValue('')
    expect(screen.getByLabelText('Ocena')).toHaveValue('')
  })
  it('sprawdza pusty przedmiot', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<GradeForm onAdd={onAdd} />)
    await wypelnij(user, '', '5')
    expect(screen.getByText('Podaj przedmiot')).toBeInTheDocument()
    expect(onAdd).not.toHaveBeenCalled()
  })
  it('odrzuca złą ocenę', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<GradeForm onAdd={onAdd} />)
    await wypelnij(user, 'Fizyka', '7')
    expect(screen.getByRole('alert')).toHaveTextContent('Ocena musi być liczbą od 1 do 6')
    expect(onAdd).not.toHaveBeenCalled()
  })
})
