"use client";

import WorkTimeline from "./WorkTimeline";
import { experiences } from "../data/experience";
import { useLanguage } from "./LanguageContext";

export default function AboutContent() {
  const es = useLanguage().language === "es";
  const localizedExperiences = experiences.map((item, i) => ({
    ...item,
    jobTitle: es ? ["Traductor", "Empleado estudiantil · Operaciones de correo", "Voluntario · Perú"][i] : item.jobTitle,
    description: es ? ["Traduzco documentos del inglés al español y viceversa, mantengo registros precisos y ayudo a dirigir las preguntas a las personas adecuadas.", "Puesto estudiantil enfocado en brindar un servicio confiable y mantener una organización cuidadosa.", "Ayudé a organizar actividades comunitarias y crear materiales para fomentar la participación."][i] : item.description,
    organization: es && i === 2 ? "Servicio comunitario" : item.organization,
  }));
  return (
    <main className="page">
      <section className="hero">
        <img className="avatar" src="/portfolio/andre-martinez.jpeg" alt="Andre Sebastian Martinez Vasquez" />
        <h1 className="hero-title">{es ? "Sobre mí" : "About me"}</h1>
        <p className="hero-subtitle">{es ? "Estudiante, creador, comunicador bilingüe y compañero de equipo." : "Student, builder, bilingual communicator, and teammate."}</p>
      </section>
      <div className="about-grid">
        <img className="about-photo" src="/portfolio/andre-martinez.jpeg" alt="Andre Sebastian Martinez Vasquez" />
        <div className="about-body">
          <p>{es ? "Me llamo Andre Sebastian Martinez Vasquez. Soy originario de Perú y actualmente estudio Ingeniería de Software en Ensign College." : "My name is Andre Sebastian Martinez Vasquez. I am originally from Peru and currently studying Software Engineering at Ensign College."}</p>
          <p>{es ? "La tecnología es uno de mis mayores intereses. Me gusta aprender cómo funcionan las aplicaciones, los sitios web y los sistemas de software, probar nuevas herramientas y desafiarme con proyectos prácticos." : "Technology is one of my biggest interests. I enjoy learning how applications, websites, and software systems work, experimenting with new tools, and challenging myself through hands-on projects."}</p>
          <p>{es ? "Mis estudios me han ayudado a crecer tanto en habilidades técnicas como de comunicación. He trabajado como traductor, apoyado las operaciones de correo y sido voluntario en mi comunidad. Estas experiencias me enseñaron a ser responsable, organizado y atento al ayudar a los demás." : "My studies have helped me grow in both technical and communication skills. I have worked as a translator, supported mail operations, and volunteered in my community. Those experiences taught me to be dependable, organized, and thoughtful when helping others."}</p>
          <p>{es ? "Fuera de los estudios, disfruto del baloncesto y el voleibol. Intento llevar a cada proyecto las lecciones de trabajo en equipo, confianza, comunicación y determinación." : "Outside of school, I enjoy basketball and volleyball. Teamwork, trust, communication, and determination are lessons I try to bring into every project."}</p>
          <p>{es ? "En 2026, participé en la competencia CyberForce con el Equipo 49 de Ensign College. Fue una oportunidad para resolver un desafío de ciberseguridad junto a un equipo." : "In 2026, I participated in the CyberForce Competition with Ensign College Team 49. It gave me practical experience working through a cybersecurity challenge with a team."}</p>
          <p className="border-l-2 border-teal-700 pl-4 font-medium text-zinc-800 dark:border-teal-300 dark:text-zinc-100">{es ? "Estoy aquí para aprender, crear, conectar y crecer. Este portafolio registra ese camino." : "I am here to learn, build, connect, and grow. This portfolio is a record of that journey."}</p>
        </div>
      </div>
      <h2 className="section-title">{es ? "Experiencia" : "Experience"}</h2>
      <WorkTimeline experiences={localizedExperiences} />
    </main>
  );
}
