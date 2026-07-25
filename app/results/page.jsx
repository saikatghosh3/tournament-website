import { AppShell } from "../../components/app-shell";
import { MatchCard, PageTitle } from "../../components/ui";
import { results } from "../../data/site";

export default function ResultsPage() {
  return (
    <AppShell>
      <PageTitle eyebrow="Match Center" title="Results">
        Final scores, decisive moments and form signals from the latest completed fixtures.
      </PageTitle>
      <section className="section">
        <div className="stack">
          {results.map((match) => <MatchCard key={match.id} match={match} />)}
        </div>
      </section>
    </AppShell>
  );
}
