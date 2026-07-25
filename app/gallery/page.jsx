import { AppShell } from "../../components/app-shell";
import { GalleryTabs } from "../../components/gallery-tabs";
import { PageTitle } from "../../components/ui";

export default function GalleryPage() {
  return (
    <AppShell>
      <PageTitle eyebrow="Visual Archive" title="Gallery">
        Browse the gallery by the three original sections: matchday, training and supporters.
      </PageTitle>
      <section className="section">
        <GalleryTabs />
      </section>
    </AppShell>
  );
}
