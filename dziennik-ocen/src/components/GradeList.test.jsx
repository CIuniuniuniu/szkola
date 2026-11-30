import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import GradeList from './GradeList'

const oceny = [{ id: 1, subject: 'Matematyka', grade: 5 }, { id: 2, subject: 'Fizyka', grade: 4 }]

describe('GradeList', () => {
  it('wyświetla oceny', () => {
    render(<GradeList grades={oceny} onRemove={() => {}} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })
  it('usuwa wybraną ocenę', async () => {
    const onRemove = vi.fn()
    const user = userEvent.setup()
    render(<GradeList grades={oceny} onRemove={onRemove} />)
    await user.click(screen.getByRole('button', { name: /usuń fizyka/i }))
    expect(onRemove).toHaveBeenCalledWith(2)
  })
})
