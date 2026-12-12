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
        <p className="hero-subtitle">{es ? "Estudiante de ingeniería de software, colaborador y comunicador bilingüe." : "Software engineering student, collaborator, and bilingual communicator."}</p>
      </section>
      <div className="about-grid">
        <img className="about-photo" src="/portfolio/andre-martinez.jpeg" alt="Andre Sebastian Martinez Vasquez" />
        <div className="about-body">
          <p>{es ? "Me llamo Andre Sebastian Martinez Vasquez. Soy de Perú y estudio Ingeniería de Software en Ensign College. Estoy construyendo mi camino hacia un futuro profesional en tecnología y ciberseguridad, combinando aprendizaje técnico con servicio y trabajo en equipo." : "My name is Andre Sebastian Martinez Vasquez. I am from Peru and study Software Engineering at Ensign College. I am building toward a future career in technology and cybersecurity by combining technical learning with service and teamwork."}</p>
          <p>{es ? "He adquirido experiencia con Git y GitHub y colaboré en la creación del sitio PhishHook para el hackatón Ensign Build. Ese proyecto me permitió contribuir a un trabajo web colaborativo y seguir aprendiendo cómo convertir ideas en algo práctico." : "I have experience with Git and GitHub and helped create the PhishHook website for the Ensign Build hackathon. The project gave me a chance to contribute to a collaborative web build and keep learning how to turn ideas into something practical."}</p>
          <p>{es ? "En la competencia CyberForce 2026 participé con el Equipo 49 de Ensign College y estuve a cargo del servidor de correo. Trabajar en un entorno de competencia me ayudó a practicar la comunicación, la responsabilidad y la resolución de problemas junto al equipo." : "At the 2026 CyberForce competition, I joined Ensign College Team 49 and was responsible for the email server. Working in a competition setting helped me practice communication, accountability, and problem-solving with a team."}</p>
          <p>{es ? "También obtuve la certificación Excel Associate de Microsoft 365 Apps. Además, participé en una capacitación de análisis forense digital con el club de ciberseguridad de Ensign College, donde aprendí conceptos para rastrear la actividad realizada en una computadora." : "I also earned the Excel Associate certification for Microsoft 365 Apps. With Ensign College's Cybersecurity Club, I took part in cyber forensics training and learned concepts for tracing activity recorded on a computer."}</p>
          <p>{es ? "Mis experiencias como traductor, empleado estudiantil y voluntario me han enseñado a ser responsable, organizado y atento al ayudar a los demás. Fuera de los estudios, disfruto del baloncesto y el voleibol, deportes que refuerzan mi aprecio por la confianza y la colaboración." : "My experiences as a translator, student employee, and volunteer have taught me to be dependable, organized, and thoughtful when helping others. Outside of school, I enjoy basketball and volleyball, which reinforce my appreciation for trust and collaboration."}</p>
          <p className="border-l-2 border-teal-700 pl-4 font-medium text-zinc-800 dark:border-teal-300 dark:text-zinc-100">{es ? "Quiero seguir aprendiendo, creando y aportando mientras me acerco a la carrera que sueño." : "I want to keep learning, building, and contributing as I work toward the career I dream of."}</p>
        </div>
      </div>
      <h2 className="section-title">{es ? "Experiencia" : "Experience"}</h2>
      <WorkTimeline experiences={localizedExperiences} />
    </main>
  );
}
