import WorkTimeline from "../../components/WorkTimeline";
import { experiences } from "../../data/experience";

export const metadata = {
  title: "About | Andre Martinez",
  description: "Learn about Andre Martinez, his studies, interests, and experience.",
};

export default function About() {
  return (
    <main className="page">
      <section className="hero">
        <img className="avatar" src="/portfolio/andre-martinez.jpeg" alt="Andre Sebastian Martinez Vasquez" />
        <h1 className="hero-title">About me</h1>
        <p className="hero-subtitle">Student, builder, bilingual communicator, and teammate.</p>
      </section>

      <div className="about-grid">
        <img className="about-photo" src="/portfolio/andre-martinez.jpeg" alt="Andre Sebastian Martinez Vasquez" />
        <div className="about-body">
          <p>
            My name is Andre Sebastian Martinez Vasquez. I am originally from Peru and currently studying Software
            Engineering at Ensign College.
          </p>
          <p>
            Technology is one of my biggest interests. I enjoy learning how applications, websites, and software systems
            work, experimenting with new tools, and challenging myself through hands-on projects.
          </p>
          <p>
            My studies have helped me grow in both technical and communication skills. I have worked as a translator,
            supported mail operations, and volunteered in my community. Those experiences taught me to be dependable,
            organized, and thoughtful when helping others.
          </p>
          <p>
            Outside of school, I enjoy basketball and volleyball. Teamwork, trust, communication, and determination are
            lessons I try to bring into every project.
          </p>
          <p>
            In 2026, I participated in the CyberForce Competition with Ensign College Team 49. It gave me practical
            experience working through a cybersecurity challenge with a team.
          </p>
          <p className="border-l-2 border-teal-700 pl-4 font-medium text-zinc-800 dark:border-teal-300 dark:text-zinc-100">
            I am here to learn, build, connect, and grow. This portfolio is a record of that journey.
          </p>
        </div>
      </div>

      <h2 className="section-title">Experience</h2>
      <WorkTimeline experiences={experiences} />
    </main>
  );
}
