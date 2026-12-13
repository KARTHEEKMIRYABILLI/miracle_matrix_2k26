import { Link } from 'react-router';
import Countdown from '../components/Countdown.jsx';
import { festivalDays } from '../data/schedule.js';

const worlds = [
  { number: '01', title: 'Technical', path: '/technical', mark: 'T' },
  { number: '02', title: 'Sports', path: '/sports', mark: 'S' },
  { number: '03', title: 'Cultural', path: '/cultural', mark: 'C' }
];

export default function Home() {
  return (
    <div className="home-page page-width">
      <div className="home-overline"><span>THE MIRACLE GROUP OF INSTITUTIONS</span><span>BHOGAPURAM · INDIA</span></div>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-copy">
          <p className="eyebrow"><span className="live-dot" /> NATIONAL LEVEL FEST · 01—03</p>
          <h1 id="home-title"><span className="home-miracle">MIRACLE</span><span className="home-matrix">MATRIX</span><span className="home-edition">2K26</span></h1>
          <p className="home-dates">28 <i>·</i> 29 <i>·</i> 30 <small>DEC 2026</small></p>
          <p className="home-location">Miracle City, Bhogapuram</p>
          <Countdown />
          <div className="home-actions"><Link className="button button-gold" to="/events">Register now <span aria-hidden="true">↗</span></Link><Link className="button button-quiet" to="/schedule">View schedule <span aria-hidden="true">↗</span></Link></div>
        </div>
        <figure className="home-banner"><img src="/images/3.webp" alt="MATRIX 2K26 festival banner showing the 28–30 December dates and technical, sports, and cultural events" width="1920" height="1080" fetchPriority="high" /><figcaption><span>OFFICIAL FEST BANNER</span><span>28—30 DEC / 2026</span></figcaption></figure>
      </section>

      <section className="home-worlds" aria-label="Choose a festival world">
        <div className="home-section-label"><span>CHOOSE YOUR WORLD</span><Link to="/events">ALL EVENTS <b aria-hidden="true">↗</b></Link></div>
        <div className="world-list">{worlds.map((world) => <Link className="world-link" to={world.path} key={world.path}><span className="world-index">{world.number}</span><strong>{world.title}</strong><span className="world-mark" aria-hidden="true">{world.mark}</span><span className="world-arrow" aria-hidden="true">↗</span></Link>)}</div>
      </section>

      <div className="home-bottomline"><span>THREE DAYS. THREE WORLDS.</span><span>28 DEC <b>—</b> 30 DEC 2026</span></div>
    </div>
  );
}
