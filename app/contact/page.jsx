import { Building2, Mail, MapPin, Phone, Send, Facebook } from "lucide-react";
import { AppShell } from "../../components/app-shell";
import { PageTitle } from "../../components/ui";
import { contactInfo } from "../../data/site";

export default function ContactPage() {
  return (
    <AppShell>
      <PageTitle eyebrow="Operations" title="Contact">
        A polished front-office contact surface for media, ticketing, partnerships and league enquiries.
      </PageTitle>
      <section className="section contact-hero">
        <aside className="contact-panel">
          <span className="eyebrow">League Office</span>
          <h2>Speak With The Right Department</h2>
          <p>Use the contact desk for matchday operations, club media, ticketing issues and commercial partnerships.</p>
          <div className="contact-methods">
            <a href={`mailto:${contactInfo.email}`}><Mail size={18} /><span>Email</span><strong>{contactInfo.email}</strong></a>
            <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}><Phone size={18} /><span>Phone</span><strong>{contactInfo.phone}</strong></a>
            <div><MapPin size={18} /><span>Address</span><strong>{contactInfo.address}</strong></div>
            <div><Building2 size={18} /><span>Venue</span><strong>{contactInfo.venue}</strong></div>
            <div><Building2 size={18} /><span>Office Hours</span><strong>{contactInfo.hours}</strong></div>
            <a href={contactInfo.facebook} target="_blank" rel="noopener noreferrer"><Facebook size={18} /><span>Facebook</span><strong>Apex Football League</strong></a>
          </div>
        </aside>
        <form className="contact-form">
          <div className="form-row">
            <label>
              Name
              <input placeholder="Your name" />
            </label>
            <label>
              Email
              <input placeholder="you@example.com" type="email" />
            </label>
          </div>
          <div className="form-row">
            <label>
              Topic
              <select defaultValue="Media">
                <option>Media</option>
                <option>Partnership</option>
                <option>Tickets</option>
                <option>Club Operations</option>
              </select>
            </label>
            <label>
              Club
              <input placeholder="Optional" />
            </label>
          </div>
          <label>
            Message
            <textarea placeholder="How can the league office help?" />
          </label>
          <button className="button primary" type="button"><Send size={18} /> Submit enquiry</button>
        </form>
      </section>
    </AppShell>
  );
}
