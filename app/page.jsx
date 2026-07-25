import { ArrowRight, BarChart3, CalendarDays, ShieldCheck, Trophy } from "lucide-react";
import Link from "next/link";
import { AppShell } from "../components/app-shell";
import { Hero } from "../components/hero";
import Image from "next/image";
import { MatchCard, NewsTicker, PlayerProfileCard, SectionHeader, StatCard, TeamCard, UpcomingMatch } from "../components/ui";
import { fixtures, galleryItems, historyMoments, news, players, standings, teams } from "../data/site";

export default function HomePage() {
  return (
    <AppShell>
      <Hero />
      <NewsTicker items={news} />
      <section className="section">
        <div className="metrics-grid">
          <StatCard icon={<Trophy />} label="Clubs" value="12" detail="Premier division sides" />
          <StatCard icon={<CalendarDays />} label="Matchweeks" value="22" detail="Home and away calendar" />
          <StatCard icon={<BarChart3 />} label="Goals" value="186" detail="Current season total" />
          <StatCard icon={<ShieldCheck />} label="Clean Sheets" value="41" detail="Across all competitions" />
        </div>
      </section>
      <section className="section split-layout">
        <div>
          <SectionHeader eyebrow="Next Kickoff" title="Upcoming Match" actionHref="/fixtures" actionLabel="View all fixtures" />
          <UpcomingMatch match={fixtures[0]} />
        </div>
        <aside className="panel table-panel">
          <SectionHeader eyebrow="Table" title="Top Four" actionHref="/points-table" actionLabel="Full table" compact />
          <div className="mini-table">
            {standings.slice(0, 4).map((row) => (
              <div className="table-row" key={row.team}>
                <span>{row.position}</span>
                <strong>{row.team}</strong>
                <span>{row.played}</span>
                <b>{row.points}</b>
              </div>
            ))}
          </div>
        </aside>
      </section>
      <section className="section split-layout">
        <div>
          <SectionHeader eyebrow="Fixture List" title="Next Three Matches" actionHref="/fixtures" actionLabel="Full schedule" />
          <div className="stack">
            {fixtures.slice(0, 3).map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>
        <aside className="feature-card editorial-note">
          <span className="eyebrow">League Note</span>
          <h2>Every point now changes the title picture.</h2>
          <p>The next two matchweeks include first versus second, a midfield control battle and a stadium sellout at Union Field.</p>
        </aside>
      </section>
      <section className="section">
        <SectionHeader eyebrow="Club Index" title="Professional Team Profiles" actionHref="/teams" actionLabel="Explore teams" />
        <div className="card-grid three">
          {teams.slice(0, 3).map((team) => (
            <TeamCard key={team.slug} team={team} />
          ))}
        </div>
      </section>
      <section className="section">
        <SectionHeader eyebrow="Player Profiles" title="Key Players To Watch" actionHref="/players" actionLabel="All players" />
        <div className="player-profile-grid">
          {players.slice(0, 4).map((player) => (
            <PlayerProfileCard key={player.id} player={player} />
          ))}
        </div>
      </section>
      <section className="section">
        <SectionHeader eyebrow="Gallery" title="Matchday In Pictures" actionHref="/gallery" actionLabel="Open gallery" />
        <div className="gallery-preview">
          {galleryItems.slice(0, 4).map((item, index) => (
            <Link className={index === 0 ? "gallery-tile large" : "gallery-tile"} href="/gallery" key={item.title}>
              <Image src={item.image} alt={item.title} width={900} height={680} />
              <span>{item.type}</span>
              <strong>{item.title}</strong>
            </Link>
          ))}
        </div>
      </section>
      <section className="section">
        <SectionHeader eyebrow="History" title="The League Story" actionHref="/history" actionLabel="Full history" />
        <div className="history-strip">
          {historyMoments.map((moment) => (
            <article key={moment.year}>
              <span>{moment.year}</span>
              <h3>{moment.title}</h3>
              <p>{moment.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="cta-band">
        <div>
          <span className="eyebrow">Match Center</span>
          <h2>Results, rankings and club data in one composed experience.</h2>
        </div>
        <Link className="button primary" href="/results">
          Latest results <ArrowRight size={18} />
        </Link>
      </section>
    </AppShell>
  );
}
