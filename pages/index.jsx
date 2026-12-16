import Head from 'next/head';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import About from '../components/About';
import Timeline from '../components/Timeline';
import Skills from '../components/Skills';
import HowIWork from '../components/HowIWork';
import Certificates from '../components/Certificates';
import Recommendations from '../components/Recommendations';
import Footer from '../components/Footer';
import { person, experience, education } from '../data/content';

export default function Home() {
  return (
    <>
      <Head>
        <title>{`${person.name} — ${person.role}`}</title>
        <meta
          name="description"
          content="Senior Technical Consultant: 300+ SaaS rollouts for 100+ enterprise clients. Remote-first, based in Europe."
        />
        <link rel="canonical" href="https://www.hugopenacho.com" />
      </Head>

      <Nav />

      <main>
        <Hero />
        <Timeline
          id="experience"
          eyebrow="Career"
          title="Work Experience"
          subtitle="Six years of experience in IT, from Software Development at Siemens to Technical Consultancy at Textkernel / Bullhorn"
          items={experience}
          surface={true}
        />
        <Timeline
          id="education"
          eyebrow="Background"
          title="Academic History"
          items={education}
          surface={false}
        />
        <HowIWork />
        <Skills />
        <Certificates limit={5} />
        <About />
        <Recommendations />
        <Footer />
      </main>
    </>
  );
}
