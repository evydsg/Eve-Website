import './PortfolioFeatures.css';

const events = [
  {
    id: 'engenharia-sem-fronteiras-2026',
    title: 'Da Formação à Tesla: Uma Trajectória de Excelência e Oportunidades Globais',
    organizer: 'Engenharia Sem Fronteiras MZ',
    role: 'Invited guest',
    date: '2026-12-12',
    dateLabel: 'December 12, 2026',
    location: 'Online',
    description: 'A conversation about my path from studying computer science to working at Tesla, and what it takes to build an engineering career across borders.',
    flyer: '/events/engenharia-sem-fronteiras-2026.webp',
    flyerWidth: 1122,
    flyerHeight: 1402,
    announcement: 'https://pt.linkedin.com/posts/engenharia-sem-fronteiras_da-forma%C3%A7%C3%A3o-%C3%A0-tesla-o-que-%C3%A9-preciso-para-activity-7535993428313010177-ul9B',
  },
];

const youtubeChannel = 'https://www.youtube.com/@staypositive_podcast';

export function PastEvents() {
  return (
    <section id="events" className="portfolio-feature" data-theme="dark" aria-labelledby="events-title">
      <div className="portfolio-feature__inner">
        <header className="portfolio-feature__header">
          <p className="portfolio-feature__eyebrow">Talks &amp; conversations</p>
          <h2 id="events-title">Past Events</h2>
        </header>
        <ul className="portfolio-feature__events">
          {events.map((event) => (
            <li key={event.id}>
              <article className="portfolio-feature__event">
                <div className="portfolio-feature__flyer">
                  <a href={event.flyer} aria-label={`Open full flyer: ${event.title}`}>
                    <img
                      src={event.flyer}
                      alt={`Event flyer featuring Evelise Guenda for ${event.organizer}`}
                      width={event.flyerWidth}
                      height={event.flyerHeight}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                </div>
                <div className="portfolio-feature__body">
                  <p className="portfolio-feature__eyebrow">{event.role}</p>
                  <h3 lang="pt">{event.title}</h3>
                  <p className="portfolio-feature__meta">{event.organizer} · <time dateTime={event.date}>{event.dateLabel}</time> · {event.location}</p>
                  <p className="portfolio-feature__description">{event.description}</p>
                  <a className="portfolio-feature__text-link" href={event.announcement}>Organizer’s announcement <span aria-hidden="true">↗</span></a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function YouTube() {
  return (
    <section id="youtube" className="portfolio-feature portfolio-feature--youtube" data-theme="dark" aria-labelledby="youtube-title">
      <div className="portfolio-feature__inner">
        <div className="portfolio-feature__channel">
          <svg className="portfolio-feature__play" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect x="3" y="9" width="42" height="30" rx="9" stroke="currentColor" strokeWidth="2" />
            <path d="m20 17 12 7-12 7V17Z" fill="currentColor" />
          </svg>
          <div className="portfolio-feature__body">
            <p className="portfolio-feature__eyebrow">Watch on YouTube</p>
            <h2 id="youtube-title">Stay Positive Podcast</h2>
            <p className="portfolio-feature__description">Conversations about faith, resilience, and finding hope in the middle of real life.</p>
            <a className="portfolio-feature__button" href={youtubeChannel}>Watch on YouTube <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
