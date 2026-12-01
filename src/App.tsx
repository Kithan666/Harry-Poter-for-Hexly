import { useMemo, useState } from 'react'
import { characters } from './data/characters'
import './App.css'

export function App() {
  const [name, setName] = useState('')
  const [school, setSchool] = useState('')

  const filtered = useMemo(
    () =>
      characters.filter((c) => {
        const byName = c.name.toLowerCase().includes(name.toLowerCase())
        const bySchool = school ? c.house === school : true
        return byName && bySchool
      }),
    [name, school]
  )

  return (
    <div className="app">
      <header className="header">
        <h1 className="header__title">Harry Potter</h1>
        <p className="header__subtitle">
          View all characters from the Harry Potter universe
        </p>
      </header>

      <form className="filters" onSubmit={(e) => e.preventDefault()}>
        <label className="field">
          <span className="field__label">Name</span>
          <input
            className="field__input"
            type="text"
            placeholder="Hermione"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label className="field">
          <span className="field__label">School</span>
          <select
            className="field__input"
            value={school}
            onChange={(e) => setSchool(e.target.value)}
          >
            <option value="">Choose one</option>
            <option value="Gryffindor">Gryffindor</option>
            <option value="Slytherin">Slytherin</option>
            <option value="Hufflepuff">Hufflepuff</option>
            <option value="Ravenclaw">Ravenclaw</option>
          </select>
        </label>
      </form>

      <div className="grid">
        {filtered.map((c) => (
          <article className="card" key={c.id}>
            <img className="card__image" src={c.image} alt={c.name} />
            <div className="card__body">
              <h2 className="card__name">{c.name}</h2>
              <dl className="card__info">
                <div className="row"><dt>Actor:</dt><dd>{c.actor}</dd></div>
                <div className="row"><dt>Gender:</dt><dd>{c.gender}</dd></div>
                <div className="row"><dt>House:</dt><dd>{c.house}</dd></div>
                <div className="row"><dt>Wand core:</dt><dd>{c.wandCore}</dd></div>
                <div className="row"><dt>Alive:</dt><dd>{c.alive ? 'yes' : 'no'}</dd></div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default App