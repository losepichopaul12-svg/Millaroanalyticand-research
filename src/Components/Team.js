import React from "react";
import "./Team.css";

function Team() {
  const members = [
    {
      name: "Dimphine Epetet",
      role: "Program and Project Manager ",
      bio: " A results-driven manager skilled in project coordination, stakeholder engagement, and implementation oversight. Dimphine ensures that all MARC projects are delivered on time, within scope, and aligned with client objectives and quality standards.",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
      initials: "DE",
    },
    {
      name: "Boaz Ibuya",
      role: "Field Coordinator & Enumerator Lead ",
      bio: "An experienced field professional overseeing data collection logistics, quality assurance, and field team supervision. Boaz ensures data integrity through meticulous planning, training, and field management",
      image: "/Team/boaz.jpeg",
      initials: "BI",
    },
    {
      name: "Loreng Gerald",
      role: "Data Scientist & Statistician ",
      bio: "An accomplished data analyst with strong expertise in statistical modeling, data visualization, and performance measurement systems. Gerald leads MARC’s data analytics portfolio, ensuring that data insights are translated into clear, actionable intelligence for decision-making.",
      image: "/Team/gerald.jpeg",
      initials: "LG",
    },
    {
      name: "Dr.Eriong`oa Kanyamann,PHD",
      role: "Research & M&E Specialist ",
      bio: "A seasoned researcher and evaluation expert with extensive experience in designing and managing large-scale studies, program assessments, and data-driven learning initiatives. Dr. Kenyamann leads the development of robust research frameworks and ensures methodological excellence across all MARC projects.",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
      initials: "EK",
    },
     {
      name: "Meya Brian",
      role: "Technical Lead & Subject Matter Expert",
      bio: "A versatile specialist providing technical insights and sectoral expertise across agriculture, livelihoods, and community development. Meya supports the translation of research findings into practical strategies and programmatic solutions.",
      image: "Team/brian.jpeg",
      initials: "MB",
    },
  ];

  return (
    <div className="container team-section">
      <div className="text-center mb-5">
        <small className="text-uppercase fw-bold team-eyebrow">
          The People Behind the Data
        </small>
        <h1 className="h2 fw-bold team-heading mt-1">Meet Our Team</h1>
        <p className="team-copy mx-auto team-intro">
          A dedicated team of statisticians, field coordinators, and ICT
          specialists based in Lodwar.
        </p>
      </div>

      <div className="row g-4">
        {members.map((member, index) => (
          <div className="col-sm-6 col-lg-3" key={index}>
            <div className="team-card h-100 d-flex flex-column shadow-sm">
              <div className="team-avatar-wrapper">
                <img
                  src={member.image}
                  alt={member.name}
                  className="team-avatar-img"
                />
                <span className="team-initials-badge">{member.initials}</span>
              </div>
              <div className="p-4 d-flex flex-column flex-grow-1">
                <h2 className="h5 fw-bold team-heading mb-1">{member.name}</h2>
                <p className="small team-role mb-2">{member.role}</p>
                <p className="small team-copy mb-0">{member.bio}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Team;