import './Partnerships.css';

export default function Partnerships() {
  return (
    <section
      id="partnerships"
      className="portfolio-partnerships"
      data-theme="dark"
      aria-labelledby="portfolio-partnerships-title"
    >
      <h2 id="portfolio-partnerships-title">Partnerships</h2>
      <a
        className="portfolio-partnerships__link"
        href="https://www.jasminejonesphotography.com/"
      >
        <img
          src="/jasmine-k-jones-photography.png"
          alt="Jasmine K. Jones Photography"
          width="1000"
          height="1000"
          loading="lazy"
          decoding="async"
        />
      </a>
    </section>
  );
}
