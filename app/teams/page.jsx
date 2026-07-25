import { AppShell } from "../../components/app-shell";
import { PageTitle, TeamCard } from "../../components/ui";
import { teams } from "../../data/site";

export default function TeamsPage() {
  return (
    <AppShell>
      <PageTitle eyebrow="Clubs" title="Teams">
        Every club profile keeps the focus on football identity, venue and leadership.
      </PageTitle>
      <section className="section">
        <div className="card-grid three">
          {teams.map((team) => <TeamCard key={team.slug} team={team} />)}
        </div>
      </section>
    </AppShell>
  );
}
