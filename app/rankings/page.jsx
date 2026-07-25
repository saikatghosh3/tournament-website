"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Star } from "lucide-react";
import { AppShell } from "../../components/app-shell";
import { PageTitle } from "../../components/ui";
import { players } from "../../data/site";

const tabs = [
  { id: "overall", label: "Top Overall" },
  { id: "goalkeepers", label: "Goalkeepers" },
  { id: "defenders", label: "Defenders" },
  { id: "scorers", label: "Top Scorers" },
  { id: "assists", label: "Top Assists" }
];

export default function RankingsPage() {
  const [activeTab, setActiveTab] = useState("overall");

  const getRankings = () => {
    switch (activeTab) {
      case "overall":
        return [...players].sort((a, b) => b.rating - a.rating).slice(0, 20);
      case "goalkeepers":
        return [...players].filter((p) => p.position === "Goalkeeper").sort((a, b) => b.rating - a.rating).slice(0, 20);
      case "defenders":
        return [...players].filter((p) => p.position === "Defender").sort((a, b) => b.rating - a.rating).slice(0, 20);
      case "scorers":
        return [...players].sort((a, b) => b.goals - a.goals).slice(0, 20);
      case "assists":
        return [...players].sort((a, b) => b.assists - a.assists).slice(0, 20);
      default:
        return [...players].sort((a, b) => b.rating - a.rating).slice(0, 20);
    }
  };

  const ranked = getRankings();

  return (
    <AppShell>
      <PageTitle eyebrow="Performance" title="Player Rankings">
        Comprehensive leaderboard with ratings calculated from goals, assists, saves, cards and tournament performance.
      </PageTitle>
      <section className="section">
        <div className="ranking-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={activeTab === tab.id ? "active" : ""}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="ranking-list">
          {ranked.map((player, index) => (
            <Link className={`ranking-card${index === 0 ? " top" : ""}`} href={`/players/${player.id}`} key={player.id}>
              <div className={`ranking-position${index === 0 ? " top" : ""}`}>
                <span>{index + 1}</span>
              </div>
              <div className="ranking-photo">
                <Image src={player.image} alt={player.name} width={80} height={80} />
              </div>
              <div className="ranking-info">
                <h3>{player.name}</h3>
                <span>{player.club}</span>
                <span className="ranking-position-tag">{player.position}</span>
              </div>
              <div className="ranking-stats">
                {activeTab === "scorers" ? (
                  <div className="ranking-stat">
                    <strong>{player.goals}</strong>
                    <span>Goals</span>
                  </div>
                ) : activeTab === "assists" ? (
                  <div className="ranking-stat">
                    <strong>{player.assists}</strong>
                    <span>Assists</span>
                  </div>
                ) : activeTab === "goalkeepers" ? (
                  <>
                    <div className="ranking-stat">
                      <strong>{player.saves}</strong>
                      <span>Saves</span>
                    </div>
                    <div className="ranking-stat">
                      <strong>{player.cleanSheets}</strong>
                      <span>CS</span>
                    </div>
                  </>
                ) : activeTab === "defenders" ? (
                  <>
                    <div className="ranking-stat">
                      <strong>{player.ballClears}</strong>
                      <span>Clears</span>
                    </div>
                    <div className="ranking-stat">
                      <strong>{player.goals}</strong>
                      <span>Goals</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="ranking-stat">
                      <strong>{player.goals}</strong>
                      <span>Goals</span>
                    </div>
                    <div className="ranking-stat">
                      <strong>{player.assists}</strong>
                      <span>Assists</span>
                    </div>
                  </>
                )}
              </div>
              <div className="ranking-rating">
                <Star size={16} />
                <strong>{player.rating}</strong>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="feature-card rating-system-card">
          <h2>Rating System</h2>
          <p>Player ratings are calculated based on comprehensive match statistics:</p>
          <div className="rating-rules-grid">
            <div className="rating-rule-group">
              <h3>General</h3>
              <div className="rating-rules">
                <span>Goal: +2</span>
                <span>Assist: +1</span>
                <span>Ball Clear (Def): +0.2</span>
                <span>Chance Created: +0.1</span>
                <span>Chance Missed: -0.1</span>
              </div>
            </div>
            <div className="rating-rule-group">
              <h3>Goalkeeper</h3>
              <div className="rating-rules">
                <span>Ball Save: +0.2</span>
                <span>Penalty Save: +1</span>
                <span>Tie-break Save: +0.8</span>
                <span>Penalty Not Saved: -0.2</span>
                <span>Goal Conceded: -0.5</span>
              </div>
            </div>
            <div className="rating-rule-group">
              <h3>Awards</h3>
              <div className="rating-rules">
                <span>MOTM: +2</span>
                <span>Final MOTM: +5</span>
                <span>Player of Tournament: +10</span>
                <span>Top Scorer: +8</span>
                <span>Top Assist Provider: +4</span>
              </div>
            </div>
            <div className="rating-rule-group">
              <h3>Cards & Penalties</h3>
              <div className="rating-rules">
                <span>Yellow Card: -5</span>
                <span>Red Card: -8</span>
                <span>Penalty Goal: +1</span>
                <span>Penalty Miss: -1</span>
                <span>Tie-break Goal: +0.2</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
