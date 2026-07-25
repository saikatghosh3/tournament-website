import { AppShell } from "../../components/app-shell";
import { PageTitle, PlayerCard } from "../../components/ui";
import { players } from "../../data/site";

export default function PlayersPage() {
  return (
    <AppShell>
      <PageTitle eyebrow="Squads" title="Players">
        Focused player cards with form, role and club context presented in a mature visual language.
      </PageTitle>
      <section className="section">
        <div className="card-grid three">
          {players.map((player) => <PlayerCard key={player.id} player={player} />)}
        </div>
      </section>
    </AppShell>
  );
}
