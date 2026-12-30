import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, History, MousePointerClick, SearchX } from "lucide-react";
import { BeforeAfter } from "@/components/before-after";
import { CTASection } from "@/components/cta-section";
import { HomeOffer } from "@/components/home-offer";
import { PageMotion } from "@/components/page-motion";
import { SectionHeading } from "@/components/section-heading";
import { FallingBars } from "@/components/falling-bars";
import { Logo, LogoMark } from "@/components/logo";
import { Snowfall } from "@/components/snowfall";
import { getDictionary } from "@/lib/dictionaries";
import { festiveOffer } from "@/lib/offers";
import { localizePath, type Locale } from "@/lib/i18n";
import { getDeployedProjects, getProcessSteps, getServices } from "@/lib/localized-content";
import { pageMetadata } from "@/lib/seo";
import { pricingCopy } from "@/views/pricing";

const en = {
  metaTitle: "VISION. | Website Design & Local SEO in Cyprus",
  metaDescription: "Websites designed and built in Cyprus to bring you enquiries: web design, local SEO, Google Business Profile and ongoing care. Free website audit.",
  titleLead: "Built with clarity",
  titleAccent: "Designed for what’s next.",
  lead: "Websites, e-shops, booking systems and IT for businesses in Cyprus. We design them, build them and keep them running.",
  auditButton: "Get a Free Website Audit",
  workButton: "View our work",
  artLabel: "Illustrative VISION. website concept",
  coverCard: { title: "What we cover", items: ["Websites", "Google and local SEO", "Systems and IT"] },
  screen: { nav: ["Services", "Work", "Contact"], title: "Your business, online.", body: "Web design and IT" },
  brandCard: ["A digital studio", "in Cyprus."],
  analyticsCard: ["What we measure", "Calls, enquiries, bookings"],
  serviceIndexLabel: "What VISION. can help with",
  serviceIndex: ["Website Design & Development", "Local SEO", "Google Business", "Website Care", "Analytics", "Conversion Design"],
  problem: {
    title: "Is your online presence costing you customers?",
    body: "A weak or outdated digital presence doesn’t just look bad. It creates doubt, loses visibility and makes the next step harder.",
    items: [
      { title: "Looks outdated", body: "A poor first impression makes even an excellent business feel less credible than it really is." },
      { title: "Hard to find", body: "A beautiful website has little value when customers cannot discover it at the moment they need you." },
      { title: "Doesn't convert", body: "Visitors should immediately know how to call, message, book or make an enquiry." },
    ],
    fix: "We fix all three",
  },
  services: {
    title: "A connected digital presence, built around growth.",
    body: "Start with the foundation you need today, then add visibility, measurement and practical support as the business grows.",
  },
  systems: {
    title: "Need more than a website?",
    body: "We also build the systems behind the counter, with a clear starting price for each.",
    link: "See all prices",
    from: "from",
    items: { "E-shop": "Card payments, delivery and stock you update yourself.", "Online Booking System": "Live availability with confirmations and reminders.", "Restaurant Ordering": "QR menu, kitchen screen and payment at the table.", "Custom Web App": "Client portals, dashboards and staff tools." },
  },
  work: {
    title: "Client websites, live now.",
    body: "An online jewellery store and a retail platform with its own loyalty app.",
    all: "See all work",
    liveAlt: "{name} live website",
    liveBadge: "Live site ↗",
  },
  process: {
    title: "A clear process, without the mystery.",
    body: "You always know what is happening, what we need from you and what comes next.",
  },
  cta: {
    title: "Your digital presence can do more.",
    body: "Tell us where the business is today. We will show you what to fix first.",
  },
};

const el: typeof en = {
  metaTitle: "Κατασκευή Ιστοσελίδων & SEO στην Κύπρο | VISION.",
  metaDescription: "Η VISION. δημιουργεί σύγχρονες, επαγγελματικές ιστοσελίδες για επιχειρήσεις στην Κύπρο. Ανακαλύψτε υπηρεσίες web design, SEO και ψηφιακής ανάπτυξης.",
  titleLead: "Χτισμένο με σαφήνεια",
  titleAccent: "Σχεδιασμένο για ό,τι έρχεται.",
  lead: "Ιστοσελίδες, e-shops, συστήματα κρατήσεων και IT για επιχειρήσεις στην Κύπρο. Τα σχεδιάζουμε, τα κατασκευάζουμε και τα κρατάμε σε λειτουργία.",
  auditButton: "Δωρεάν αξιολόγηση",
  workButton: "Τα έργα μας",
  artLabel: "Ενδεικτικό concept ιστοσελίδας της VISION.",
  coverCard: { title: "Τι καλύπτουμε", items: ["Ιστοσελίδες", "Google και SEO", "Συστήματα και IT"] },
  screen: { nav: ["Υπηρεσίες", "Έργα", "Επικοινωνία"], title: "Η επιχείρησή σας, online.", body: "Web design και IT" },
  brandCard: ["Ένα ψηφιακό studio", "στην Κύπρο."],
  analyticsCard: ["Τι μετράμε", "Κλήσεις, αιτήματα, κρατήσεις"],
  serviceIndexLabel: "Πώς μπορεί να βοηθήσει η VISION.",
  serviceIndex: ["Σχεδιασμός & Κατασκευή Ιστοσελίδων", "Τοπικό SEO", "Google Business", "Website Care", "Analytics", "Σχεδιασμός για Μετατροπές"],
  problem: {
    title: "Σας κοστίζει πελάτες η online παρουσία σας;",
    body: "Μια αδύναμη ή παρωχημένη ψηφιακή παρουσία δεν είναι απλώς άσχημη. Δημιουργεί αμφιβολίες, χάνει ορατότητα και δυσκολεύει το επόμενο βήμα.",
    items: [
      { title: "Δείχνει παρωχημένη", body: "Μια κακή πρώτη εντύπωση κάνει ακόμη και μια εξαιρετική επιχείρηση να φαίνεται λιγότερο αξιόπιστη απ’ ό,τι πραγματικά είναι." },
      { title: "Δύσκολα βρίσκεται", body: "Μια όμορφη ιστοσελίδα έχει μικρή αξία όταν οι πελάτες δεν μπορούν να τη βρουν τη στιγμή που σας χρειάζονται." },
      { title: "Δεν φέρνει πελάτες", body: "Ο επισκέπτης πρέπει να ξέρει αμέσως πώς να τηλεφωνήσει, να στείλει μήνυμα, να κλείσει ραντεβού ή να κάνει ένα αίτημα." },
    ],
    fix: "Τα διορθώνουμε και τα τρία",
  },
  services: {
    title: "Μια ενιαία ψηφιακή παρουσία, χτισμένη για ανάπτυξη.",
    body: "Ξεκινήστε με τη βάση που χρειάζεστε σήμερα και προσθέστε ορατότητα, μέτρηση και πρακτική υποστήριξη καθώς μεγαλώνει η επιχείρηση.",
  },
  systems: {
    title: "Θέλετε κάτι παραπάνω από ιστοσελίδα;",
    body: "Φτιάχνουμε και τα συστήματα πίσω από τον πάγκο, με ξεκάθαρη τιμή εκκίνησης για το καθένα.",
    link: "Δείτε όλες τις τιμές",
    from: "από",
    items: { "E-shop": "Πληρωμές με κάρτα, αποστολές και απόθεμα που ενημερώνετε εσείς.", "Online Booking System": "Ζωντανή διαθεσιμότητα με επιβεβαιώσεις και υπενθυμίσεις.", "Restaurant Ordering": "QR μενού, οθόνη κουζίνας και πληρωμή στο τραπέζι.", "Custom Web App": "Πύλες πελατών, dashboards και εργαλεία προσωπικού." },
  },
  work: {
    title: "Έργα πελατών σε λειτουργία.",
    body: "Ένα ηλεκτρονικό κατάστημα κοσμημάτων και μια πλατφόρμα λιανικής με δική της εφαρμογή επιβράβευσης.",
    all: "Όλα τα έργα",
    liveAlt: "Η ιστοσελίδα {name} σε λειτουργία",
    liveBadge: "Σε λειτουργία ↗",
  },
  process: {
    title: "Μια ξεκάθαρη διαδικασία, χωρίς μυστήρια.",
    body: "Ξέρετε πάντα τι γίνεται, τι χρειαζόμαστε από εσάς και τι ακολουθεί.",
  },
  cta: {
    title: "Η ψηφιακή σας παρουσία μπορεί να κάνει περισσότερα.",
    body: "Πείτε μας πού βρίσκεται σήμερα η επιχείρηση. Θα σας δείξουμε τι να διορθώσετε πρώτα.",
  },
};

const copy = { en, el };
const problemIcons = [History, SearchX, MousePointerClick] as const;

export function homeMetadata(locale: Locale) {
  const t = copy[locale];
  return pageMetadata({ locale, path: "/", title: t.metaTitle, description: t.metaDescription, absoluteTitle: true });
}

export function HomeView({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const path = (href: string) => localizePath(locale, href);
  const services = getServices(locale);
  const deployedProjects = getDeployedProjects(locale);
  const systems = pricingCopy(locale).solutions.filter((solution) => solution.name in t.systems.items);
  const processSteps = getProcessSteps(locale);

  return (
    <main className="motion-page home-motion-page">
      <PageMotion />
      <section className={`hero home-hero${festiveOffer.active ? " is-offer" : " is-brand"}`}>
        {festiveOffer.active ? <Snowfall /> : <><LogoMark className="home-hero-mark" /><FallingBars /></>}
        <div className="site-container home-hero-grid">
          <div className="home-hero-copy">
            {festiveOffer.active && <HomeOffer locale={locale} href={path("/pricing")} />}
            <h1>{t.titleLead}<span>.</span><br /><em>{t.titleAccent}</em></h1>
            <p className="home-hero-lead">{t.lead}</p>
            <div className="home-hero-actions">
              <Link className="button button-dark home-hero-button" href={path("/free-audit")}>{t.auditButton} <ArrowRight aria-hidden="true" /></Link>
              <Link className="button button-outline home-hero-button" href={path("/work")}>{t.workButton} <ArrowRight aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="home-hero-art" aria-label={t.artLabel}>
            <div className="home-growth-card" aria-hidden="true"><strong>{t.coverCard.title}</strong><ul>{t.coverCard.items.map((item) => <li key={item}><Check />{item}</li>)}</ul></div>
            <div className="home-screen" aria-hidden="true">
              <div className="home-screen-top"><Logo className="logo-light" />{t.screen.nav.map((item) => <span key={item}>{item}</span>)}</div>
              <div className="home-screen-image"><Image src="/images/home-hero-architecture.webp" alt="" fill sizes="(max-width: 760px) 90vw, 650px" priority /></div>
              <div className="home-screen-copy"><p>{t.screen.title}</p><small>{t.screen.body}</small></div>
            </div>
            <div className="home-brand-card" aria-hidden="true"><LogoMark /><small>{t.brandCard[0]}<br />{t.brandCard[1]}</small></div>
            <div className="home-analytics-card" aria-hidden="true"><strong>{t.analyticsCard[0]}</strong><svg viewBox="0 0 230 62" preserveAspectRatio="none"><path d="M0 52 C22 50 27 36 43 41 S72 52 89 30 S116 43 132 29 S157 37 173 15 S205 29 230 5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg><span>{t.analyticsCard[1]}</span></div>
          </div>
          <div className="home-service-index" aria-label={t.serviceIndexLabel}>
            {t.serviceIndex.map((label) => <div key={label}><strong>{label}</strong></div>)}
          </div>
        </div>
      </section>

      <section className="problem-section section-pad">
        <div className="site-container">
          <SectionHeading className="motion-reveal" title={t.problem.title} body={t.problem.body} />
          <div className="problem-grid">
            {t.problem.items.map(({ title, body }, index) => { const Icon = problemIcons[index]; return <article key={title} className="problem-item" data-motion="rise"><i className="problem-icon" aria-hidden="true"><Icon /></i><h3>{title}</h3><p>{body}</p></article>; })}
          </div>
          <p className="fix-statement" data-motion="rise">{t.problem.fix}<span>.</span></p>
        </div>
      </section>

      <section className="services-section section-pad">
        <div className="site-container">
          <SectionHeading className="motion-reveal" title={t.services.title} body={t.services.body} />
          <div className="service-list">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link key={service.slug} href={path(`/services/${service.slug}`)} className="service-row" data-motion="rise">
                  <Icon aria-hidden="true" />
                  <div><h3>{service.title}</h3><p>{service.short}</p></div>
                  <ArrowUpRight className="service-arrow" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
          <div className="home-systems" data-motion="rise">
            <div className="home-systems-copy">
              <h3>{t.systems.title}</h3>
              <p>{t.systems.body}</p>
              <Link className="text-link" href={path("/pricing")}>{t.systems.link} <ArrowRight aria-hidden="true" /></Link>
            </div>
            <ul>
              {systems.map((system) => <li key={system.name}><strong>{system.title}</strong><p>{t.systems.items[system.name as keyof typeof t.systems.items]}</p><span>{t.systems.from} {system.price}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <BeforeAfter copy={getDictionary(locale).beforeAfter} />

      <section className="process-section section-pad">
        <div className="site-container">
          <SectionHeading className="motion-reveal" title={t.process.title} body={t.process.body} light />
          <div className="process-list">
            {processSteps.map(([number, title, body]) => <article key={number} data-motion="rise"><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="work-section section-pad">
        <div className="site-container">
          <div className="section-topline"><SectionHeading className="motion-reveal" title={t.work.title} body={t.work.body} /><Link className="text-link" href={path("/work")}>{t.work.all} <ArrowUpRight /></Link></div>
          <div className="project-grid">
            {deployedProjects.map((project) => (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-card project-live" key={project.slug} data-motion="rise">
                <div className="project-image-wrap">
                  <Image src={project.image} alt={t.work.liveAlt.replace("{name}", project.name)} fill sizes="(max-width: 900px) 100vw, 50vw" loading="eager" fetchPriority="low" className="project-image project-image-live" />
                  <span className="concept-badge live-badge">{t.work.liveBadge}</span>
                </div>
                <div className="project-meta"><div><span>{project.industry}</span><h3>{project.name}</h3></div></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CTASection locale={locale} title={t.cta.title} body={t.cta.body} />
    </main>
  );
}
