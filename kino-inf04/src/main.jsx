import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function obliczKoszt(liczba, rodzaj, popcorn) {
  return liczba * ((rodzaj === 'normalny' ? 25 : 18) + (popcorn ? 12 : 0));
}

function App() {
  const [film, setFilm] = useState('Interstellar');
  const [nazwisko, setNazwisko] = useState('');
  const [liczba, setLiczba] = useState('1');
  const [rodzaj, setRodzaj] = useState('normalny');
  const [popcorn, setPopcorn] = useState(false);
  const [blad, setBlad] = useState('');
  const [rezerwacja, setRezerwacja] = useState(null);

  function zatwierdz(e) {
    e.preventDefault();
    const n = Number(liczba);
    if (!nazwisko.trim() || !Number.isInteger(n) || n < 1 || n > 10) {
      setBlad('Podaj imię i nazwisko oraz liczbę biletów od 1 do 10.');
      setRezerwacja(null);
      return;
    }
    setBlad('');
    setRezerwacja({ film, nazwisko: nazwisko.trim(), liczba: n, rodzaj, popcorn, koszt: obliczKoszt(n, rodzaj, popcorn) });
  }

  return <main>
    <header><h1>Kino – rezerwacja biletów</h1></header>
    <form onSubmit={zatwierdz} noValidate>
      <label htmlFor="film">Wybierz film:</label>
      <select id="film" value={film} onChange={e => setFilm(e.target.value)}>
        {['Interstellar', 'Gladiator', 'Shrek'].map(f => <option key={f}>{f}</option>)}
      </select>
      <label htmlFor="nazwisko">Imię i nazwisko:</label>
      <input id="nazwisko" value={nazwisko} onChange={e => setNazwisko(e.target.value)} placeholder="Jan Kowalski" required />
      <label htmlFor="liczba">Liczba biletów:</label>
      <input id="liczba" type="number" min="1" max="10" step="1" value={liczba} onChange={e => setLiczba(e.target.value)} required />
      <fieldset><legend>Rodzaj biletu:</legend>
        <label className="choice"><input type="radio" name="rodzaj" checked={rodzaj === 'normalny'} onChange={() => setRodzaj('normalny')} /> Normalny (25 zł)</label>
        <label className="choice"><input type="radio" name="rodzaj" checked={rodzaj === 'ulgowy'} onChange={() => setRodzaj('ulgowy')} /> Ulgowy (18 zł)</label>
      </fieldset>
      <label className="choice"><input type="checkbox" checked={popcorn} onChange={e => setPopcorn(e.target.checked)} /> Popcorn (+12 zł za osobę)</label>
      <button type="submit">Zarezerwuj</button>
      {blad && <p className="error" role="alert">{blad}</p>}
    </form>
    {rezerwacja && <section className="summary" aria-live="polite">
      <h2>Podsumowanie rezerwacji</h2>
      <p>Klient: {rezerwacja.nazwisko}</p><p>Film: {rezerwacja.film}</p>
      <p>Liczba biletów: {rezerwacja.liczba}</p><p>Rodzaj biletu: {rezerwacja.rodzaj}</p>
      <p>Popcorn: {rezerwacja.popcorn ? 'Tak' : 'Nie'}</p>
      <strong>Do zapłaty: {rezerwacja.koszt} zł</strong>
    </section>}
    <footer>Autor: numer zdającego</footer>
  </main>;
}
createRoot(document.getElementById('root')).render(<App />);
