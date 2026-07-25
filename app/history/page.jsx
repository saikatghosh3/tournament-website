import { Trophy, Medal, Target, Star, ShieldCheck } from "lucide-react";
import { AppShell } from "../../components/app-shell";
import { PageTitle } from "../../components/ui";
import { tournamentHistory } from "../../data/site";

export default function HistoryPage() {
  return (
    <AppShell>
      <PageTitle eyebrow="Legacy" title="Tournament History">
        Every season of the Apex Football League, with champions, runners-up and standout performers.
      </PageTitle>
      <section className="section">
        <div className="tournament-timeline">
          {tournamentHistory.map((season) => (
            <article className="season-card" key={season.year}>
              <div className="season-year">
                <span>{season.year}</span>
                <small>Season</small>
              </div>
              <div className="season-details">
                <div className="season-row champion-row">
                  <div className="season-award">
                    <Trophy size={20} />
                    <div>
                      <span className="eyebrow">Champion</span>
                      <strong>{season.champion}</strong>
                    </div>
                  </div>
                  <div className="season-award">
                    <Medal size={20} />
                    <div>
                      <span className="eyebrow">Runner-up</span>
                      <strong>{season.runnerUp}</strong>
                    </div>
                  </div>
                </div>
                <div className="season-row">
                  <div className="season-award">
                    <Target size={20} />
                    <div>
                      <span className="eyebrow">Top Scorer</span>
                      <strong>{season.topScorer.name}</strong>
                      <small>{season.topScorer.goals} goals &middot; {season.topScorer.club}</small>
                    </div>
                  </div>
                  <div className="season-award">
                    <Star size={20} />
                    <div>
                      <span className="eyebrow">Best Player</span>
                      <strong>{season.bestPlayer.name}</strong>
                      <small>{season.bestPlayer.club}</small>
                    </div>
                  </div>
                  <div className="season-award">
                    <ShieldCheck size={20} />
                    <div>
                      <span className="eyebrow">Best Goalkeeper</span>
                      <strong>{season.bestGoalkeeper.name}</strong>
                      <small>{season.bestGoalkeeper.club}</small>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
