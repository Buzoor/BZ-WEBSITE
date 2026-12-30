import SectionHeading from '../components/SectionHeading'
import WhatsAppButton from '../components/WhatsAppButton'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import { aboutContent } from '../content/about'

export default function About() {
  return <>
    <PageHero
      className="dark about-hero"
      eyebrow="About BZ Concept"
      title={<>We see what your<br/><em>ideas can become.</em></>}
      description="Get to know the thinking, creativity and purpose behind BZ Concept."
      image="/assets/images/hero/about-hero-creative-professional.png"
      imagePosition="68% center"
    />
    <section className="story section-pad">
      <Reveal><SectionHeading eyebrow="Our story" title={aboutContent.story}/></Reveal>
      <div className="story-mark">BZ<br/><span>CONCEPT</span></div>
    </section>
    <section className="principles section-pad">
      <div className="principles-intro">
        <span className="eyebrow">The foundation</span>
        <h2>Purpose gives creativity its direction.</h2>
      </div>
      <div className="principles-grid">
        {[
          ['Purpose', aboutContent.purpose],
          ['Mission', aboutContent.mission],
          ['Vision', aboutContent.vision],
        ].map(([title, text]) => <Reveal key={title}>
          <article><span className="mono">{title.toUpperCase()}</span><p>{text}</p></article>
        </Reveal>)}
      </div>
    </section>
    <section className="difference why-bz section-pad dark">
      <div className="why-bz-copy">
        <Reveal>
          <SectionHeading
            light
            eyebrow="The BZ difference"
            title="Strategy with a pulse."
            intro="We bring the clarity of a strategist, the instinct of a creative and the curiosity to keep looking."
          />
        </Reveal>
      </div>
      <img
        className="why-bz-pulse"
        src="/assets/images/sections/why-bz-pulse.png"
        alt="A glowing ECG pulse line"
        loading="lazy"
      />
      <div className="difference-list">
        {aboutContent.difference.map((item, index) => <div key={item}>
          <span className="mono">0{index + 1}</span>
          <h3>{item}</h3>
        </div>)}
      </div>
    </section>
    <section className="quote section-pad">
      <p>“{aboutContent.philosophy}”</p>
      <span className="eyebrow">Our creative philosophy</span>
    </section>
    <section className="simple-cta">
      <h2>Bring us the question<br/><em>behind the brief.</em></h2>
      <WhatsAppButton/>
    </section>
  </>
}
