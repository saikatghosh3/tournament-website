import { notFound } from "next/navigation";
import { CalendarDays, MapPin, Star, Trophy, AlertTriangle, Circle } from "lucide-react";
import { AppShell } from "../../../components/app-shell";
import { PageTitle } from "../../../components/ui";
import { results, matchDetails } from "../../../data/site";

export function generateStaticParams() {
  return results.map((result) => ({ id: result.id }));
}

export default async function ResultDetailPage({ params }) {
  const { id } = await params;
  const result = results.find((item) => item.id === id);
  if (!result) notFound();

  const detail = matchDetails.find((item) => item.id === id);

  const homePlayers = detail ? detail.playerStats.filter((s) => s.team === detail.home) : [];
  const awayPlayers = detail ? detail.playerStats.filter((s) => s.team === detail.away) : [];
  const homeGk = detail ? detail.goalkeeperStats.find((g) => g.team === detail.home) : null;
  const awayGk = detail ? detail.goalkeeperStats.find((g) => g.team === detail.away) : null;

  return (
    <AppShell>
      <PageTitle eyebrow={result.date} title={`${result.home} ${result.score} ${result.away}`}>
        {result.note}
      </PageTitle>

      <section className="section">
        <div className="match-detail-hero">
          <div className="match-detail-scoreboard">
            <div className="match-detail-team">
              <strong>{result.home}</strong>
              <span>Home</span>
            </div>
            <div className="match-detail-score">
              <span>{detail ? detail.homeScore : result.score.split(" - ")[0]}</span>
              <small>FT</small>
              <span>{detail ? detail.awayScore : result.score.split(" - ")[1]}</span>
            </div>
            <div className="match-detail-team">
              <strong>{result.away}</strong>
              <span>Away</span>
            </div>
          </div>
          <div className="match-detail-info">
            <span><CalendarDays size={15} /> {result.date}</span>
            <span><MapPin size={15} /> {result.venue}</span>
            {detail && detail.winningTeam !== "Draw" && (
              <span><Trophy size={15} /> {detail.winningTeam}</span>
            )}
            {detail && detail.manOfTheMatch && (
              <span><Star size={15} /> MOTM: {detail.manOfTheMatch}</span>
            )}
          </div>
        </div>
      </section>

      {detail && (
        <>
          {(detail.yellowCards.home.length > 0 || detail.yellowCards.away.length > 0 ||
            detail.redCards.home.length > 0 || detail.redCards.away.length > 0) && (
            <section className="section">
              <div className="match-detail-cards-section">
                <h2>Disciplinary</h2>
                <div className="cards-display">
                  {detail.yellowCards.home.length > 0 && (
                    <div className="cards-list">
                      <span className="team-label">{detail.home}</span>
                      {detail.yellowCards.home.map((player) => (
                        <span key={player} className="card-badge yellow"><AlertTriangle size={14} /> {player}</span>
                      ))}
                    </div>
                  )}
                  {detail.yellowCards.away.length > 0 && (
                    <div className="cards-list">
                      <span className="team-label">{detail.away}</span>
                      {detail.yellowCards.away.map((player) => (
                        <span key={player} className="card-badge yellow"><AlertTriangle size={14} /> {player}</span>
                      ))}
                    </div>
                  )}
                  {detail.redCards.home.length > 0 && (
                    <div className="cards-list">
                      <span className="team-label">{detail.home}</span>
                      {detail.redCards.home.map((player) => (
                        <span key={player} className="card-badge red"><Circle size={14} /> {player}</span>
                      ))}
                    </div>
                  )}
                  {detail.redCards.away.length > 0 && (
                    <div className="cards-list">
                      <span className="team-label">{detail.away}</span>
                      {detail.redCards.away.map((player) => (
                        <span key={player} className="card-badge red"><Circle size={14} /> {player}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          <section className="section">
            <h2 style={{ marginBottom: "18px" }}>Player Statistics</h2>
            <div className="match-stats-grid">
              <div className="stats-team-group">
                <h3>{detail.home}</h3>
                <div className="player-stats-table">
                  <div className="player-stats-header">
                    <span>Player</span>
                    <span>G</span>
                    <span>A</span>
                    <span>BC</span>
                    <span>MC</span>
                    <span>CC</span>
                  </div>
                  {homePlayers.map((stat) => (
                    <div className="player-stats-row" key={stat.name}>
                      <strong>{stat.name}</strong>
                      <span>{stat.goals}</span>
                      <span>{stat.assists}</span>
                      <span>{stat.ballClears}</span>
                      <span>{stat.missedChances}</span>
                      <span>{stat.chancesCreated}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="stats-team-group">
                <h3>{detail.away}</h3>
                <div className="player-stats-table">
                  <div className="player-stats-header">
                    <span>Player</span>
                    <span>G</span>
                    <span>A</span>
                    <span>BC</span>
                    <span>MC</span>
                    <span>CC</span>
                  </div>
                  {awayPlayers.map((stat) => (
                    <div className="player-stats-row" key={stat.name}>
                      <strong>{stat.name}</strong>
                      <span>{stat.goals}</span>
                      <span>{stat.assists}</span>
                      <span>{stat.ballClears}</span>
                      <span>{stat.missedChances}</span>
                      <span>{stat.chancesCreated}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="section">
            <h2 style={{ marginBottom: "18px" }}>Goalkeeper Statistics</h2>
            <div className="match-stats-grid">
              {homeGk && (
                <div className="stats-team-group">
                  <h3>{detail.home}</h3>
                  <div className="player-stats-table">
                    <div className="player-stats-header">
                      <span>Goalkeeper</span>
                      <span>Saves</span>
                      <span>Pen Saves</span>
                      <span>Conceded</span>
                    </div>
                    <div className="player-stats-row">
                      <strong>{homeGk.name}</strong>
                      <span>{homeGk.saves}</span>
                      <span>{homeGk.penaltySaves}</span>
                      <span>{homeGk.goalsConceded}</span>
                    </div>
                  </div>
                </div>
              )}
              {awayGk && (
                <div className="stats-team-group">
                  <h3>{detail.away}</h3>
                  <div className="player-stats-table">
                    <div className="player-stats-header">
                      <span>Goalkeeper</span>
                      <span>Saves</span>
                      <span>Pen Saves</span>
                      <span>Conceded</span>
                    </div>
                    <div className="player-stats-row">
                      <strong>{awayGk.name}</strong>
                      <span>{awayGk.saves}</span>
                      <span>{awayGk.penaltySaves}</span>
                      <span>{awayGk.goalsConceded}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </AppShell>
  );
}
