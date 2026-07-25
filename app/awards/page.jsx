import Image from "next/image";
import { Trophy, Medal, Star, ShieldCheck, Award, UserCheck } from "lucide-react";
import { AppShell } from "../../components/app-shell";
import { PageTitle } from "../../components/ui";
import { seasonAwards } from "../../data/site";

const iconMap = {
  "Champion": <Trophy size={28} />,
  "Runner-up": <Medal size={28} />,
  "Player of the Tournament": <Star size={28} />,
  "Top Scorer": <Award size={28} />,
  "Best Goalkeeper": <ShieldCheck size={28} />,
  "Young Player of the Tournament": <UserCheck size={28} />
};

export default function AwardsPage() {
  return (
    <AppShell>
      <PageTitle eyebrow="Honors" title="Season Awards">
        The 2026 Apex Football League season awards recognizing outstanding individual and team achievement.
      </PageTitle>
      <section className="section">
        <div className="awards-grid">
          {seasonAwards.map((award) => (
            <article className="award-card" key={award.category}>
              <div className="award-image">
                <Image src={award.image} alt={award.winner} width={600} height={400} />
                <div className="award-icon">{iconMap[award.category]}</div>
              </div>
              <div className="award-body">
                <span className="eyebrow">{award.category}</span>
                <h3>{award.winner}</h3>
                <p>{award.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
