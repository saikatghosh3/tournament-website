import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CalendarDays, MapPin, Shield, Star } from "lucide-react";

export function PageTitle({ eyebrow, title, children }) {
  return (
    <section className="page-title">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </section>
  );
}

export function SectionHeader({ eyebrow, title, actionHref, actionLabel, compact = false }) {
  return (
    <div className={`section-header ${compact ? "compact" : ""}`}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {actionHref && (
        <Link href={actionHref} className="text-link">
          {actionLabel} <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  );
}

export function StatCard({ icon, label, value, detail }) {
  return (
    <article className="stat-card">
      <div className="stat-icon">{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </article>
  );
}

export function MatchCard({ match }) {
  return (
    <article className="match-card">
      <div className="match-meta">
        <span><CalendarDays size={15} /> {match.date}</span>
        <span><MapPin size={15} /> {match.venue}</span>
      </div>
      <div className="match-main">
        <strong>{match.home}</strong>
        <span>{match.score || match.time}</span>
        <strong>{match.away}</strong>
      </div>
      <p>{match.note}</p>
    </article>
  );
}

export function NewsTicker({ items }) {
  const joined = items.join(" \u00a0\u00a0\u00a0|\u00a0\u00a0\u00a0 ");
  return (
    <section className="news-ticker" aria-label="Latest league news">
      <strong>Latest</strong>
      <div className="news-ticker-track">
        <div className="news-ticker-scroll">
          <span className="news-ticker-content">{joined}</span>
          <span className="news-ticker-content">{joined}</span>
        </div>
      </div>
    </section>
  );
}

export function UpcomingMatch({ match }) {
  return (
    <article className="upcoming-match">
      <div className="match-stage">
        <span className="eyebrow">Upcoming Match</span>
        <h2>{match.home} vs {match.away}</h2>
        <p>{match.note}</p>
      </div>
      <div className="scoreboard">
        <strong>{match.home}</strong>
        <span>{match.time}</span>
        <strong>{match.away}</strong>
      </div>
      <div className="match-meta boxed">
        <span><CalendarDays size={15} /> {match.date}</span>
        <span><MapPin size={15} /> {match.venue}</span>
      </div>
    </article>
  );
}

export function TeamCard({ team }) {
  return (
    <Link className="entity-card" href={`/teams/${team.slug}`}>
      <Image src={team.image} alt={`${team.name} stadium`} width={720} height={450} />
      <div>
        <span className="badge">{team.city}</span>
        <h3>{team.name}</h3>
        <p>{team.identity}</p>
        <small><Shield size={14} /> {team.manager}</small>
      </div>
    </Link>
  );
}

export function PlayerCard({ player }) {
  return (
    <Link className="entity-card" href={`/players/${player.id}`}>
      <Image src={player.image} alt={player.name} width={720} height={450} />
      <div>
        <span className="badge">{player.position}</span>
        <h3>{player.name}</h3>
        <p>{player.club}</p>
        <small><Star size={14} /> {player.rating} form rating</small>
      </div>
    </Link>
  );
}

export function PlayerProfileCard({ player }) {
  return (
    <Link className="player-profile" href={`/players/${player.id}`}>
      <Image src={player.image} alt={player.name} width={620} height={760} />
      <div className="player-profile-body">
        <span className="badge">{player.position}</span>
        <h3>{player.name}</h3>
        <p>{player.club}</p>
        <div className="player-stats">
          <span><strong>{player.goals}</strong> Goals</span>
          <span><strong>{player.assists}</strong> Assists</span>
          <span><strong>{player.rating}</strong> Rating</span>
        </div>
      </div>
    </Link>
  );
}

export function DataTable({ columns, rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
