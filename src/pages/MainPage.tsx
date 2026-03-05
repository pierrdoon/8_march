import { useState } from 'react'
import { Link } from 'react-router-dom'
import { colleaguesList } from '@/store/colleagues'
import { secretWishes } from '@/data/secretWishes'
import './MainPage.css'

export function MainPage() {
  const [showSecretWishes, setShowSecretWishes] = useState(false)
  const [activeWishIndex, setActiveWishIndex] = useState(0)

  return (
    <div className="main-page">
      <div className="main-page__bg" aria-hidden />
      <header className="main-header">
        <span className="main-header__date">8 марта</span>
        <h1 className="main-header__title">С праздником весны!</h1>
        <p className="main-header__subtitle">
          Дорогие коллеги, примите самые тёплые поздравления с Международным женским днём.
          Выбирайте своё имя — для вас персональное поздравление.
        </p>
      </header>
      <nav className="colleagues-nav">
        <ul className="colleagues-list">
          {colleaguesList.map((colleague) => (
            <li key={colleague.id} className="colleagues-list__item">
              <Link
                to={`/colleague/${colleague.id}`}
                className="colleague-link"
              >
                <span className="colleague-link__flower">🌸</span>
                {colleague.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="secret-wishes">
        {!showSecretWishes ? (
          <button
            type="button"
            className="secret-wishes__reveal"
            onClick={() => setShowSecretWishes(true)}
          >
            💌 Хочу увидеть пожелания от коллег
          </button>
        ) : (
          <div className="secret-wishes__content">
            <h2 className="secret-wishes__title">Пожелания от коллег</h2>
            <div className="secret-wishes__tabs">
              {secretWishes.map((wish, index) => (
                <button
                  key={wish.name}
                  type="button"
                  className={`secret-wishes__tab ${activeWishIndex === index ? 'secret-wishes__tab--active' : ''}`}
                  onClick={() => setActiveWishIndex(index)}
                >
                  {wish.name.split(' ')[0]}
                </button>
              ))}
            </div>
            <div className="secret-wishes__card">
              <div className="secret-wishes__card-header">
                <img
                  src={secretWishes[activeWishIndex].image}
                  alt={secretWishes[activeWishIndex].name}
                  className="secret-wishes__photo"
                />
                <h3 className="secret-wishes__name">{secretWishes[activeWishIndex].name}</h3>
              </div>
              <p className="secret-wishes__text">
                {secretWishes[activeWishIndex].text}
              </p>
            </div>
          </div>
        )}
      </section>

      <footer className="main-footer">
        <p>С любовью и благодарностью — ваши коллеги</p>
      </footer>
    </div>
  )
}
