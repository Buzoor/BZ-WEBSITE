import { projects } from '../content/projects'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
export default function Work() { return <><section className="page-hero work-hero"><div><span className="eyebrow">Selected work / Case studies</span><h1>Ideas, in<br /><em>the wild.</em></h1></div><p>A growing archive of questions, choices and creative outcomes.</p></section><section className="work-index section-pad"><Reveal><SectionHeading eyebrow="The archive" title="Every project starts somewhere." intro="The portfolio is ready for the stories that deserve to be documented. Add a project entry and its assets to keep this page growing." /></Reveal><div className="projects-grid projects-grid-large">{projects.map((project, index) => <Reveal key={project.slug}><ProjectCard project={project} index={index} /></Reveal>)}</div></section></> }
