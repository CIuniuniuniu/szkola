import { useState } from 'react'
import GradeForm from './components/GradeForm'
import GradeList from './components/GradeList'
import { calcAverage } from './utils/grades'
import './App.css'

let nextId = 1

export default function App() {
  const [grades, setGrades] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState('')

  function addGrade({ subject, grade }) {
    const id = nextId++
    setGrades(prev => [...prev, { id, subject, grade }])
  }

  function removeGrade(id) {
    setGrades(prev => prev.filter(g => g.id !== id))
  }

  async function loadSample() {
    setLoading(true)
    setLoadError('')
    try {
      const response = await fetch('/grades.json')
      if (!response.ok) throw new Error('HTTP ' + response.status)
      const data = await response.json()
      const newGrades = data.map(g => ({ ...g, id: nextId++ }))
      setGrades(prev => [...prev, ...newGrades])
    } catch {
      setLoadError('Nie udało się pobrać danych')
    } finally {
      setLoading(false)
    }
  }

  const subjects = [...new Set(grades.map(g => g.subject))]
  const visible = filter === 'all' ? grades : grades.filter(g => g.subject === filter)
  const average = calcAverage(visible.map(g => g.grade))

  return <main>
    <h1>Dziennik ocen</h1>
    <GradeForm onAdd={addGrade} />
    <label htmlFor="filter">Filtr</label>
    <select id="filter" value={filter} onChange={e => setFilter(e.target.value)}>
      <option value="all">Wszystkie</option>
      {subjects.map(s => <option key={s} value={s}>{s}</option>)}
    </select>
    <button onClick={loadSample} disabled={loading}>Wczytaj przykładowe oceny</button>
    {loading && <p>Ładowanie…</p>}
    {loadError && <p role="alert">{loadError}</p>}
    <GradeList grades={visible} onRemove={removeGrade} />
    <p>{average === null ? 'Brak ocen' : `Średnia: ${average.toFixed(2)}`}</p>
  </main>
}
