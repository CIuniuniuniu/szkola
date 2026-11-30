import { useState } from 'react'
import { validateGrade } from '../utils/grades'

export default function GradeForm({ onAdd }) {
  const [subject, setSubject] = useState('')
  const [grade, setGrade] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const name = subject.trim()
    const number = Number(grade)
    if (!name) {
      setError('Podaj przedmiot')
      return
    }
    if (!validateGrade(number)) {
      setError('Ocena musi być liczbą od 1 do 6')
      return
    }
    onAdd({ subject: name, grade: number })
    setSubject('')
    setGrade('')
    setError('')
  }

  return <form onSubmit={handleSubmit}>
    <label htmlFor="subject">Przedmiot</label>
    <input id="subject" value={subject} onChange={e => setSubject(e.target.value)} />
    <label htmlFor="grade">Ocena</label>
    <input id="grade" value={grade} onChange={e => setGrade(e.target.value)} />
    <button type="submit">Dodaj</button>
    {error && <p role="alert">{error}</p>}
  </form>
}
