import { AppShell } from "../../components/app-shell";
import { MatchCard, PageTitle } from "../../components/ui";
import { fixtures } from "../../data/site";

export default function FixturesPage() {
  return (
    <AppShell>
      <PageTitle eyebrow="Schedule" title="Fixtures">
        Upcoming matches are organized for quick scanning, with venue context and competitive notes.
      </PageTitle>
      <section className="section">
        <div className="stack">
          {fixtures.map((match) => <MatchCard key={match.id} match={match} />)}
        </div>
      </section>
    </AppShell>
  );
}
