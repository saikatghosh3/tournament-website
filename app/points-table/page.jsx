import { AppShell } from "../../components/app-shell";
import { DataTable, PageTitle } from "../../components/ui";
import { standings } from "../../data/site";

export default function PointsTablePage() {
  const rows = standings.map((team) => [team.position, team.team, team.played, team.won, team.drawn, team.lost, team.gd, team.points]);

  return (
    <AppShell>
      <PageTitle eyebrow="Competition" title="Points Table">
        A clean league table with enough density for comparison without turning into clutter.
      </PageTitle>
      <section className="section">
        <DataTable columns={["#", "Club", "P", "W", "D", "L", "GD", "PTS"]} rows={rows} />
      </section>
    </AppShell>
  );
}
