import { useParams, Link } from 'react-router-dom'
import { useColleaguesStore } from '@/store/colleagues'
import { colleagueMessages } from '@/data/colleagueMessages'
import './ColleaguePage.css'

const defaultMessage = `Пусть этот весенний день принесёт вам радость, улыбки и тёплые слова.
Благодарим за ваш труд, доброту и отличную работу в нашей команде.
Желаем счастья, здоровья и исполнения желаний! 💐`

export function ColleaguePage() {
  const { id } = useParams<{ id: string }>()
  const getColleagueById = useColleaguesStore((s) => s.getColleagueById)
  const colleague = id ? getColleagueById(id) : undefined

  if (!colleague) {
    return (
      <div className="colleague-page colleague-page--error">
        <p>Коллега не найдена.</p>
        <Link to="/" className="back-link">← На главную</Link>
      </div>
    )
  }

  const firstName = colleague.name.split(' ')[0] || colleague.name
  const message = colleagueMessages[colleague.id] ?? defaultMessage

  return (
    <div className="colleague-page">
      <div className="colleague-page__bg" aria-hidden />
      <Link to="/" className="back-link back-link--top">← Все коллеги</Link>
      <article className="colleague-card">
        <div className="colleague-card__decoration">🌷 ✿ 🌸 ✿ 🌺</div>
        <h1 className="colleague-card__title">С 8 марта, {firstName}!</h1>
        <p className="colleague-card__message">{message}</p>
        <p className="colleague-card__sign">— С любовью, коллеги</p>
        <Link to="/" className="back-link">← Вернуться к списку</Link>
      </article>
    </div>
  )
}
