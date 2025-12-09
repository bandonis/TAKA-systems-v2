import React from 'react';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
};

const heroContent = {
  eyebrow: 'TAKA Expeditions',
  title: 'UNLEASH YOUR WILD',
  subtitle:
    'Immersive hikes that blend somatic practices, cold-water rituals, and Baltic coastline storytelling.',
  backgroundImage: 'https://picsum.photos/id/1018/1920/1080',
  ctas: [
    { label: 'Book a hike', href: '#contact', primary: true },
    { label: 'Discover the journey', href: '#journey', primary: false },
  ],
};

const journeyHighlights = [
  {
    title: 'Awaken Your Senses',
    description:
      'Mindful breathing, barefoot grounding, and guided rituals that reconnect you to the coastline.',
    detail: 'Sunrise breathwork + forest bathing',
  },
  {
    title: 'Move with the Tides',
    description:
      'Traverse cliffs, dunes, and secret coves with expert guides who read the sea’s moods.',
    detail: 'Adaptive routes for every group',
  },
  {
    title: 'Integrate & Reflect',
    description:
      'Journaling, herbal infusions, and fireside sharing circles to anchor the experience.',
    detail: 'Custom prompts + warm cedar tea',
  },
];

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    caption: 'Mist-filled pine trails',
  },
  {
    src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80',
    caption: 'Tidal cliff bathing',
  },
  {
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    caption: 'Nordic cold-plunge rituals',
  },
  {
    src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
    caption: 'Guided dusk hikes',
  },
  {
    src: 'https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=900&q=80',
    caption: 'Herbal integration circles',
  },
  {
    src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
    caption: 'Waveside breath sessions',
  },
];

const testimonials = [
  {
    quote:
      '“I arrived burnt out and left humming with energy. TAKA’s guides choreograph the coast like a symphony.”',
    author: 'Elīna Vītola',
    role: 'Creative Director, Riga',
  },
  {
    quote:
      '“The cold plunge plus storytelling unlocked parts of me I forgot existed. Authentic, safe, unforgettable.”',
    author: 'Mārtiņš Sīlis',
    role: 'Somatic Coach',
  },
  {
    quote:
      '“A rare blend of wilderness skill and mindful facilitation. Every detail felt intentional.”',
    author: 'Sofia Anders',
    role: 'Photographer, Stockholm',
  },
];

const contactDetails = {
  title: 'Ready to roam?',
  subtitle:
    'Share your intention and we’ll craft a bespoke coastal immersion for your team or private circle.',
  email: 'hello@takahike.lv',
  phone: '+371 0000 0000',
};

const footerLinks = [
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Instagram', href: 'https://instagram.com/taka_expeditions' },
];

const footerSocials = [
  { label: 'IG', href: 'https://instagram.com/taka_expeditions' },
  { label: 'FB', href: 'https://facebook.com/takaexpeditions' },
  { label: 'YT', href: 'https://youtube.com/@takaexpeditions' },
];

const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}) => (
  <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
    {eyebrow && (
      <p className="text-sm tracking-[0.4em] uppercase text-secondary mb-4">{eyebrow}</p>
    )}
    <h2 className="font-display text-3xl md:text-5xl font-black uppercase tracking-tight text-text-dark mb-4">
      {title}
    </h2>
    {subtitle && <p className="text-lg md:text-xl text-text-muted">{subtitle}</p>}
  </div>
);

export const StaticLanding: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-background-light text-text-dark font-body">
      <header id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <img
          src={heroContent.backgroundImage}
          alt="Wild Baltic coastline"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 px-4 md:px-8 text-center text-white max-w-4xl">
          <p className="text-sm md:text-base tracking-[0.5em] uppercase mb-6 text-secondary">
            {heroContent.eyebrow}
          </p>
          <h1 className="font-display text-4xl md:text-7xl lg:text-8xl font-black uppercase leading-tight mb-6">
            {heroContent.title}
          </h1>
          <p className="text-lg md:text-2xl text-white/90 mb-10">{heroContent.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {heroContent.ctas.map((cta) => (
              <a
                key={cta.label}
                href={cta.href}
                className={`px-8 py-3 rounded-full text-sm font-semibold uppercase tracking-wide transition ${
                  cta.primary
                    ? 'bg-secondary text-white hover:bg-secondary/90'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/50'
                }`}
              >
                {cta.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <section id="journey" className="py-20 px-4 md:px-8 bg-background-dark text-text-light">
        <SectionHeading
          eyebrow="Somatic journeys"
          title="The TAKA arc"
          subtitle="A curated rhythm of arrival, expansion, and integration designed to rewild modern nervous systems."
        />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {journeyHighlights.map((item) => (
            <article key={item.title} className="bg-white/5 rounded-3xl p-8 border border-white/10 backdrop-blur">
              <h3 className="font-display text-2xl uppercase tracking-wide mb-4">{item.title}</h3>
              <p className="text-white/80 mb-6">{item.description}</p>
              <p className="text-sm tracking-[0.3em] uppercase text-secondary">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="gallery" className="py-20 px-4 md:px-8 bg-background-light">
        <SectionHeading
          eyebrow="Coastal textures"
          title="Gallery of moments"
          subtitle="Snapshots from recent nocturnal hikes, cold plunges, and integration rituals."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image) => (
            <figure key={image.src} className="group relative overflow-hidden rounded-3xl shadow-lg">
              <img
                src={image.src}
                alt={image.caption}
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-sm tracking-wide uppercase px-4 py-3">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="testimonials" className="py-20 px-4 md:px-8 bg-background-dark text-text-light">
        <SectionHeading
          eyebrow="Testimonials"
          title="Words from the wild"
          subtitle="Leaders, facilitators, and seekers who trusted the process."
        />
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote
              key={item.author}
              className="bg-white/5 rounded-3xl p-8 border border-white/10 h-full flex flex-col justify-between"
            >
              <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-6">{item.quote}</p>
              <footer>
                <p className="font-semibold uppercase tracking-wide text-secondary">{item.author}</p>
                <p className="text-sm text-white/70">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section id="contact" className="py-20 px-4 md:px-8 bg-gradient-to-b from-secondary to-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="uppercase tracking-[0.5em] mb-4">Contact</p>
          <h2 className="font-display text-4xl md:text-6xl font-black uppercase mb-6">
            {contactDetails.title}
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-10">{contactDetails.subtitle}</p>
          <div className="grid gap-6 md:grid-cols-2">
            <form className="bg-white/10 rounded-3xl p-8 backdrop-blur">
              <div className="grid gap-4">
                <input
                  className="w-full rounded-full px-5 py-3 bg-white/10 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white"
                  placeholder="Name"
                />
                <input
                  className="w-full rounded-full px-5 py-3 bg-white/10 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white"
                  placeholder="Email"
                  type="email"
                />
                <textarea
                  className="w-full rounded-2xl px-5 py-3 bg-white/10 border border-white/30 placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white min-h-[120px]"
                  placeholder="Describe your ideal experience"
                />
                <button
                  type="button"
                  className="rounded-full bg-white text-primary font-semibold uppercase tracking-wide py-3 hover:bg-white/90"
                >
                  Plan my hike
                </button>
              </div>
            </form>
            <div className="bg-white/5 rounded-3xl p-8 border border-white/20 flex flex-col justify-center">
              <p className="text-sm uppercase tracking-[0.4em] text-white/70 mb-4">Direct contact</p>
              <a href={`mailto:${contactDetails.email}`} className="text-2xl font-semibold mb-4 hover:text-white">
                {contactDetails.email}
              </a>
              <a
                href={`tel:${contactDetails.phone.replace(/\s/g, '')}`}
                className="text-lg text-white/80 hover:text-white"
              >
                {contactDetails.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white px-4 md:px-8 py-10">
        <div className="max-w-6xl mx-auto flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl uppercase tracking-[0.4em]">TAKA</p>
            <p className="text-white/70 mt-2 text-sm">
              © {new Date().getFullYear()} TAKA Expeditions. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm uppercase tracking-wide">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-white/70 hover:text-white transition">
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex gap-3">
            {footerSocials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-black transition"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StaticLanding;

