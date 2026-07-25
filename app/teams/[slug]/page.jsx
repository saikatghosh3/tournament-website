import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { AppShell } from "../../../components/app-shell";
import { PageTitle, SectionHeader } from "../../../components/ui";
import { teams } from "../../../data/site";

export function generateStaticParams() {
  return teams.map((team) => ({ slug: team.slug }));
}

export default async function TeamDetailPage({ params }) {
  const { slug } = await params;
  const team = teams.find((item) => item.slug === slug);
  if (!team) notFound();

  return (
    <AppShell>
      <PageTitle eyebrow={team.city} title={team.name}>{team.identity}</PageTitle>
      <section className="section split-layout">
        <Image className="detail-image" src={team.image} alt={`${team.name} stadium`} width={900} height={700} />
        <aside className="feature-card">
          <h2>Club Profile</h2>
          <ul className="detail-list">
            <li><span>Manager</span><strong>{team.manager}</strong></li>
            <li><span>Captain</span><strong>{team.captain}</strong></li>
            <li><span>Stadium</span><strong>{team.stadium}</strong></li>
            <li><span>Founded</span><strong>{team.founded}</strong></li>
            <li><span>Trophies</span><strong>{team.trophies}</strong></li>
          </ul>
        </aside>
      </section>
      <section className="section">
        <SectionHeader eyebrow="Team Members" title={`${team.name} Squad And Staff`} />
        <div className="member-grid">
          {team.members.map((member) => {
            const content = (
              <>
                <span className="member-number">{member.number}</span>
                <div>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
                <strong>{member.status}</strong>
              </>
            );

            return member.playerId ? (
              <Link className="member-card linked" href={`/players/${member.playerId}`} key={member.name}>
                {content}
              </Link>
            ) : (
              <article className="member-card" key={member.name}>
                {content}
              </article>
            );
          })}
        </div>
      </section>
    </AppShell>
  );
}
