import type { Metadata } from 'next'
import ContactForm from '@/components/contact-form'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'About',
  description: 'Elias Zugon is a video specialist, 3D animator and motion designer in San José, Costa Rica.',
  alternates: { canonical: '/about' },
}

const competencies = [
  'CGI & 3D animation',
  'Motion graphics & visual storytelling',
  'Entrepreneurial mindset',
  'Cross-disciplinary collaboration',
  'Bilingual communication',
  'Project delivery under deadlines',
  'Adaptability & innovation trends',
  'Creative problem-solving',
]

const tools = [
  { title: 'Editing & Post', items: ['Premiere Pro', 'DaVinci Resolve', 'Lightroom', 'Audition'] },
  { title: 'Motion & Design', items: ['After Effects', 'Illustrator', 'Photoshop', 'Figma'] },
  { title: '3D & Interactive', items: ['Blender', 'Clo3D', 'Unreal Engine'] },
  { title: 'Tech & Ops', items: ['Asana', 'Jira', 'Office365'] },
]

const experience = [
  {
    role: 'Video Specialist & Motion Designer',
    company: 'RMI Health',
    period: '2024 - 2025',
    bullets: [
      'Produced testimonial, educational, and commercial video content to drive engagement.',
      'Crafted marketing-ready visuals that improved sales and commerce communication.',
    ],
  },
  {
    role: 'Multimedia Designer | Video Editor',
    company: 'Wagner & Carter',
    period: '2023 - 2024',
    bullets: [
      'Shot and edited multimedia content for clients across diverse industries.',
      'Designed assets and landing experiences supporting digital campaigns.',
    ],
  },
  {
    role: 'Co-Founder | 3D Fashion & CGI Designer',
    company: 'Cosmic Factory',
    period: '2020 - Present',
    bullets: [
      'Designed 3D garments and digital fashion collections with technical precision and creative direction.',
      'Built immersive runway experiences including Costa Rica Fashion Week "Funtasia - Digital Runway".',
    ],
  },
  {
    role: 'Video Specialist | 3D & Motion Designer | Multimedia Creator',
    company: 'Freelance',
    period: '2015 - Present',
    bullets: [
      'Developed AR visuals, 3D animation, and motion graphics for activations and campaigns.',
      'Delivered branding, web solutions, and multimedia content across industries.',
    ],
  },
]

const education = [
  {
    degree: 'Licentiate in Informatics & Multimedia Technology (UX emphasis)',
    place: 'University of Costa Rica',
    period: 'In progress',
  },
  {
    degree: 'BA in Informatics & Multimedia Technology',
    place: 'University of Costa Rica',
    period: '2024',
  },
]

const languages = [
  { name: 'Spanish', level: 'Native' },
  { name: 'English', level: 'Advanced' },
]

export default function AboutPage() {
  return (
    <main>
      <header className="grid bg-[#c9b4ff] md:min-h-[46rem] md:grid-cols-[1.2fr_1fr]">
        <div className="page-gutter flex flex-col justify-end pb-10 pt-32 sm:pb-14">
          <h1 className="wordmark text-[clamp(2.75rem,7vw,7rem)]">Elias Zuniga Gonzalez</h1>
          <p className="mt-6 max-w-[34rem] text-lg font-medium leading-snug sm:text-2xl">
            Video specialist, 3D animator and motion designer in San José, Costa Rica, with more than ten years of
            making visuals.
          </p>
        </div>
        <img src="/aboutme/yo.webp" alt="Portrait of Elias" className="h-full max-h-[52rem] w-full object-cover object-[50%_25%]" />
      </header>

      <section className="page-gutter py-16 sm:py-24">
        <p className="max-w-[44rem] text-xl leading-relaxed sm:text-2xl">
          I studied informatics and multimedia technology with a UX emphasis, so I bring a user-centred mindset to CGI,
          motion graphics and interactive work. I collaborate across disciplines and ship under real deadlines.
        </p>
      </section>

      <section className="page-gutter pb-16 sm:pb-24">
        <h2 className="section-title mb-8">Experience</h2>
        <ol>
          {experience.map(job => (
            <li key={job.company} className="grid gap-x-8 gap-y-3 border-t-2 border-foreground py-7 md:grid-cols-[11rem_1fr_1.3fr]">
              <p className="font-semibold">{job.period}</p>
              <div>
                <h3 className="text-2xl font-extrabold leading-tight">{job.company}</h3>
                <p className="mt-1">{job.role}</p>
              </div>
              <ul className="space-y-2 leading-relaxed">
                {job.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="page-gutter bg-[#6cc5f2] py-16 sm:py-24">
        <h2 className="section-title mb-10">Tools</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map(group => (
            <div key={group.title}>
              <h3 className="mb-3 font-semibold">{group.title}</h3>
              <ul className="space-y-1 text-2xl font-extrabold leading-tight">
                {group.items.map(tool => <li key={tool}>{tool}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="page-gutter grid gap-12 py-16 sm:py-24 md:grid-cols-3">
        <div>
          <h2 className="mb-4 text-2xl font-extrabold">Education</h2>
          <ul className="space-y-5">
            {education.map(item => (
              <li key={item.degree}>
                <p className="font-semibold">{item.degree}</p>
                <p className="text-muted-foreground">{item.place}, {item.period}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-extrabold">Strengths</h2>
          <ul className="space-y-1.5">
            {competencies.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-extrabold">Languages</h2>
          <ul className="space-y-1.5">
            {languages.map(lang => <li key={lang.name}>{lang.name}, {lang.level.toLowerCase()}</li>)}
          </ul>
        </div>
      </section>

      <ContactForm field="#c9b4ff" />
      <Footer />
    </main>
  )
}
