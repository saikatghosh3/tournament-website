import Link from "next/link";
import { ArrowRight, Trophy, TrendingUp, Users } from "lucide-react";
import { FlipCountdown } from "./flip-countdown";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <img
          src="/gif/kicking-inter-miami-cf.gif"
          alt="Football highlights"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }}
        />
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-kicker">
          <span className="eyebrow">2026 Professional Season</span>
          <span className="hero-season-badge"><Trophy size={14} /> Matchweek 19</span>
        </div>
        <h1>Apex Football<br />League</h1>
        <p className="hero-subtitle">
          The premier community football tournament. Live fixtures, standings, player profiles and match stats in one place.
        </p>
        <div className="hero-actions">
          <Link className="button primary" href="/fixtures">
            Upcoming matches <ArrowRight size={18} />
          </Link>
          <Link className="button ghost" href="/rankings">
            <TrendingUp size={18} /> Player rankings
          </Link>
        </div>
        <FlipCountdown home="Northbridge Athletic" away="Harbor City FC" date="Aug 02" time="19:30" />
        <div className="hero-stats-row">
          <div className="hero-stat">
            <Users size={18} />
            <div>
              <strong>10</strong>
              <span>Clubs</span>
            </div>
          </div>
          <div className="hero-stat">
            <Trophy size={18} />
            <div>
              <strong>22</strong>
              <span>Matchweeks</span>
            </div>
          </div>
          <div className="hero-stat">
            <TrendingUp size={18} />
            <div>
              <strong>186</strong>
              <span>Goals</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
