import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Hash, Award, AlertTriangle, Circle, Shield, Star, Trophy } from "lucide-react";
import { AppShell } from "../../../components/app-shell";
import { PageTitle } from "../../../components/ui";
import { players, teams } from "../../../data/site";

export function generateStaticParams() {
  return players.map((player) => ({ id: player.id }));
}

export default async function PlayerDetailPage({ params }) {
  const { id } = await params;
  const player = players.find((item) => item.id === id);
  if (!player) notFound();
  const team = teams.find((item) => item.name === player.club);

  const isGoalkeeper = player.position === "Goalkeeper";

  return (
    <AppShell>
      <PageTitle eyebrow={`${player.club} / No. ${player.number}`} title={player.name}>{player.bio}</PageTitle>
      <section className="section player-detail-layout">
        <div className="player-portrait-panel">
          <Image className="detail-image" src={player.image} alt={player.name} width={900} height={900} />
          <div className="portrait-caption">
            <span>{player.position}</span>
            <strong>{player.nationality}</strong>
          </div>
        </div>
        <aside className="feature-card">
          <h2>Player Profile</h2>
          <ul className="detail-list">
            <li><span>Player ID</span><strong><Hash size={14} /> {player.id}</strong></li>
            <li><span>Club</span><strong>{player.club}</strong></li>
            <li><span>Position</span><strong>{player.position}</strong></li>
            <li><span>Age</span><strong>{player.age}</strong></li>
            <li><span>Height</span><strong>{player.height}</strong></li>
            <li><span>Preferred Foot</span><strong>{player.foot}</strong></li>
            <li><span>Rating</span><strong><Star size={14} /> {player.rating}</strong></li>
            {player.isCaptain && <li><span>Role</span><strong><Shield size={14} /> Captain</strong></li>}
          </ul>
          {team && <Link className="button ghost wide-button" href={`/teams/${team.slug}`}>View team members</Link>}
        </aside>
      </section>
      <section className="section player-stats-section">
        <article className="stat-card-panel">
          <div className="stat-card-header">
            <h2>Season Numbers</h2>
            <span className="stat-card-eyebrow">{player.appearances} Apps &middot; {player.minutes} Min</span>
          </div>
          <div className="stat-card-grid">
            <div className="stat-tile accent-green">
              <strong>{player.appearances}</strong>
              <span>Appearances</span>
            </div>
            <div className="stat-tile accent-green">
              <strong>{player.goals}</strong>
              <span>Goals</span>
            </div>
            <div className="stat-tile accent-blue">
              <strong>{player.assists}</strong>
              <span>Assists</span>
            </div>
            <div className="stat-tile accent-blue">
              <strong>{player.passAccuracy}</strong>
              <span>Pass Accuracy</span>
            </div>
            {isGoalkeeper ? (
              <>
                <div className="stat-tile accent-orange">
                  <strong>{player.saves}</strong>
                  <span>Saves</span>
                </div>
                <div className="stat-tile accent-green">
                  <strong>{player.cleanSheets}</strong>
                  <span>Clean Sheets</span>
                </div>
                <div className="stat-tile accent-orange">
                  <strong>{player.penaltySaves}</strong>
                  <span>Penalty Saves</span>
                </div>
                <div className="stat-tile accent-red">
                  <strong>{player.goalsConceded}</strong>
                  <span>Goals Conceded</span>
                </div>
              </>
            ) : (
              <>
                <div className="stat-tile accent-blue">
                  <strong>{player.chancesCreated}</strong>
                  <span>Chances Created</span>
                </div>
                <div className="stat-tile">
                  <strong>{player.shots}</strong>
                  <span>Shots</span>
                </div>
                <div className="stat-tile">
                  <strong>{player.ballClears}</strong>
                  <span>Ball Clears</span>
                </div>
                <div className="stat-tile accent-red">
                  <strong>{player.missedChances}</strong>
                  <span>Missed Chances</span>
                </div>
              </>
            )}
          </div>
        </article>

        <div className="stat-card-duo">
          <article className="stat-card-panel compact">
            <div className="stat-card-header">
              <h2>Discipline</h2>
            </div>
            <div className="discipline-row">
              <div className="discipline-item">
                <div className="disc-icon yellow"><AlertTriangle size={16} /></div>
                <div className="disc-data">
                  <strong>{player.yellowCards}</strong>
                  <span>Yellow Cards</span>
                </div>
              </div>
              <div className="discipline-item">
                <div className="disc-icon red"><Circle size={16} /></div>
                <div className="disc-data">
                  <strong>{player.redCards}</strong>
                  <span>Red Cards</span>
                </div>
              </div>
            </div>
          </article>
          <article className="stat-card-panel compact">
            <div className="stat-card-header">
              <h2>Awards</h2>
            </div>
            <div className="discipline-row">
              <div className="discipline-item">
                <div className="disc-icon gold"><Award size={16} /></div>
                <div className="disc-data">
                  <strong>{player.manOfTheMatch}</strong>
                  <span>MOTM</span>
                </div>
              </div>
              <div className="discipline-item">
                <div className="disc-icon gold"><Trophy size={16} /></div>
                <div className="disc-data">
                  <strong>{player.trophies}</strong>
                  <span>Trophies</span>
                </div>
              </div>
            </div>
          </article>
        </div>

        {(player.penaltyGoals > 0 || player.penaltyMissed > 0 || player.tiebreakGoals > 0) && (
          <article className="stat-card-panel compact">
            <div className="stat-card-header">
              <h2>Set Pieces & Clutch</h2>
            </div>
            <div className="stat-card-grid cols-3">
              {player.penaltyGoals > 0 && (
                <div className="stat-tile accent-green">
                  <strong>{player.penaltyGoals}</strong>
                  <span>Penalty Goals</span>
                </div>
              )}
              {player.penaltyMissed > 0 && (
                <div className="stat-tile accent-red">
                  <strong>{player.penaltyMissed}</strong>
                  <span>Penalty Missed</span>
                </div>
              )}
              {player.tiebreakGoals > 0 && (
                <div className="stat-tile accent-orange">
                  <strong>{player.tiebreakGoals}</strong>
                  <span>Tie-break Goals</span>
                </div>
              )}
            </div>
          </article>
        )}

        <div className="stat-card-duo">
          <article className="stat-card-panel compact">
            <div className="stat-card-header">
              <h2>Strengths</h2>
            </div>
            <div className="strength-list">
              {player.strengths.map((strength) => (
                <div key={strength} className="strength-chip">
                  <span className="strength-dot" />
                  {strength}
                </div>
              ))}
            </div>
          </article>
          <article className="stat-card-panel compact">
            <div className="stat-card-header">
              <h2>Recent Form</h2>
            </div>
            <ul className="form-list">
              {player.recentForm.map((item) => (
                <li key={item}>
                  <span className="form-bullet" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </AppShell>
  );
}
