export default function GradeList({ grades, onRemove }) {
  return <ul aria-label="Lista ocen">
    {grades.map(g => <li key={g.id}>
      {g.subject} – {g.grade}{' '}
      <button onClick={() => onRemove(g.id)} aria-label={`Usuń ${g.subject} ${g.grade}`}>Usuń</button>
    </li>)}
  </ul>
}
