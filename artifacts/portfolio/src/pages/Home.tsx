import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Mail, Code, Database, Terminal, Server, Star, GitFork, User, Shield, Briefcase } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen crt-flicker relative overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      <div className="scanlines"></div>
      
      {/* Decorative running sprite */}
      <div className="sprite-runner text-primary text-4xl">
        <pre className="font-pixel text-xs leading-none">
{`  o
 /|\\
 / \\`}
        </pre>
      </div>

      <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur pixel-border-secondary border-b-0 m-0">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="font-pixel text-primary text-sm md:text-base">M.A_</div>
          <div className="flex gap-4 md:gap-8 font-pixel text-[10px] md:text-xs">
            <a href="#about" className="hover:text-primary transition-colors uppercase">About</a>
            <a href="#skills" className="hover:text-accent transition-colors uppercase">Skills</a>
            <a href="#quests" className="hover:text-secondary transition-colors uppercase">Quests</a>
            <a href="#contact" className="hover:text-primary transition-colors uppercase">Contact</a>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 pt-32 pb-24 space-y-32">
        {/* HERO SECTION */}
        <section id="hero" className="flex flex-col md:flex-row items-center gap-8 md:gap-16 pt-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 space-y-6"
          >
            <div className="font-pixel text-secondary text-sm">LVL 99 DEVELOPER</div>
            <h1 className="font-pixel text-3xl md:text-5xl lg:text-6xl text-primary leading-tight blinking-cursor">
              MUSTAFA<br/>ABDELMGEED
            </h1>
            <p className="text-muted-foreground text-lg max-w-lg">
              Python developer with Django expertise. Building real-world web apps, SaaS foundations, e-commerce, and CRM systems. I turn ideas into deployed, working software.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#quests" className="pixel-panel pixel-border text-primary font-pixel text-xs hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer inline-block">
                VIEW QUESTS
              </a>
              <a href="https://github.com/MustafaAhmed-star" target="_blank" rel="noreferrer" className="pixel-panel pixel-border-secondary text-secondary font-pixel text-xs hover:bg-secondary hover:text-secondary-foreground transition-all cursor-pointer inline-flex items-center gap-2">
                <Github className="w-4 h-4" /> GITHUB
              </a>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-64 h-64 md:w-80 md:h-80 pixel-panel pixel-border-accent relative p-2"
          >
            <img src="/avatar.png" alt="Mustafa Abdelmgeed" className="w-full h-full object-cover image-pixelated" style={{ imageRendering: 'pixelated' }} />
            <div className="absolute -bottom-4 -right-4 pixel-panel pixel-border bg-background text-primary font-pixel text-[10px]">
              HP: 9999/9999
            </div>
          </motion.div>
        </section>

        {/* STATS / ABOUT */}
        <section id="about" className="pt-20">
          <h2 className="font-pixel text-2xl text-secondary mb-12 flex items-center gap-4">
            <User className="text-secondary" /> CHARACTER_INFO
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="pixel-panel pixel-border md:col-span-2 space-y-4"
            >
              <h3 className="font-pixel text-sm text-primary mb-4">BIO.TXT</h3>
              <p className="text-muted-foreground leading-relaxed">
                Self-taught craftsman specialized in Python and Django. I don't just write scripts; I architect full systems. From face-recognition attendance systems to complete e-commerce backends with real payment processing.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My workflow involves everything from database design (PostgreSQL) to containerization (Docker) and CI/CD pipelines (GitHub Actions). When I'm not writing Python, I'm exploring Java Spring Boot or crafting frontend experiences.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="pixel-panel pixel-border-accent space-y-6"
            >
              <h3 className="font-pixel text-sm text-accent mb-4">PLAYER_STATS</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-muted pb-2">
                  <span className="text-muted-foreground">CLASS</span>
                  <span className="font-pixel text-xs text-foreground">FULLSTACK</span>
                </div>
                <div className="flex justify-between items-center border-b border-muted pb-2">
                  <span className="text-muted-foreground">FACTION</span>
                  <span className="font-pixel text-xs text-foreground">PYTHON</span>
                </div>
                <div className="flex justify-between items-center border-b border-muted pb-2">
                  <span className="text-muted-foreground">FOLLOWERS</span>
                  <span className="font-pixel text-xs text-primary">46</span>
                </div>
                <div className="flex justify-between items-center border-b border-muted pb-2">
                  <span className="text-muted-foreground">REPOS</span>
                  <span className="font-pixel text-xs text-secondary">29</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="pt-20">
          <h2 className="font-pixel text-2xl text-accent mb-12 flex items-center gap-4">
            <Shield className="text-accent" /> SKILL_TREE
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            <SkillBar name="Python" level={100} icon={<Terminal className="w-4 h-4" />} />
            <SkillBar name="Django" level={100} icon={<Server className="w-4 h-4" />} />
            <SkillBar name="Django REST" level={85} icon={<Database className="w-4 h-4" />} />
            <SkillBar name="PostgreSQL" level={85} icon={<Database className="w-4 h-4" />} />
            <SkillBar name="Docker" level={75} icon={<Server className="w-4 h-4" />} />
            <SkillBar name="JavaScript" level={75} icon={<Code className="w-4 h-4" />} />
            <SkillBar name="HTML/CSS" level={85} icon={<Code className="w-4 h-4" />} />
            <SkillBar name="Java / Spring Boot" level={65} icon={<Terminal className="w-4 h-4" />} />
            <SkillBar name="Git / CI/CD" level={85} icon={<GitFork className="w-4 h-4" />} />
            <SkillBar name="Payment APIs" level={75} icon={<Briefcase className="w-4 h-4" />} />
          </div>
        </section>

        {/* PROJECTS */}
        <section id="quests" className="pt-20">
          <h2 className="font-pixel text-2xl text-primary mb-12 flex items-center gap-4">
            <Briefcase className="text-primary" /> QUEST_LOG
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PROJECTS.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="pt-20 pb-32 text-center flex flex-col items-center">
          <h2 className="font-pixel text-2xl text-secondary mb-8">INITIATE_CONTACT</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-12">
            Looking for a developer to join your party? Ready to tackle new challenges and build incredible software.
          </p>
          <a 
            href="https://github.com/MustafaAhmed-star" 
            target="_blank" 
            rel="noreferrer"
            className="pixel-panel pixel-border text-primary font-pixel text-sm md:text-base hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer flex items-center gap-4 py-4 px-8"
          >
            <Github className="w-6 h-6" />
            OPEN GITHUB PROFILE
          </a>
        </section>
      </main>
    </div>
  );
}

function SkillBar({ name, level, icon }: { name: string, level: number, icon: React.ReactNode }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="space-y-2"
    >
      <div className="flex justify-between items-center text-sm">
        <span className="flex items-center gap-2 font-bold text-foreground">
          <span className="text-primary">{icon}</span> {name}
        </span>
        <span className="font-pixel text-[10px] text-muted-foreground">LVL {Math.floor(level/10)}</span>
      </div>
      <div className="h-4 w-full bg-muted pixel-border p-[2px] m-0">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full bg-primary"
        />
      </div>
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="pixel-panel pixel-border group hover:bg-muted/30 transition-colors flex flex-col h-full"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-pixel text-sm text-secondary group-hover:text-primary transition-colors leading-relaxed">
          {project.name}
        </h3>
        <div className="flex gap-2 text-xs">
          {project.stars > 0 && (
            <span className="flex items-center gap-1 text-accent">
              <Star className="w-3 h-3 fill-accent" /> {project.stars}
            </span>
          )}
          {project.forks > 0 && (
            <span className="flex items-center gap-1 text-muted-foreground">
              <GitFork className="w-3 h-3" /> {project.forks}
            </span>
          )}
        </div>
      </div>
      <p className="text-muted-foreground text-sm flex-grow mb-6 leading-relaxed">
        {project.desc}
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag: string) => (
          <span key={tag} className="text-[10px] font-pixel text-muted-foreground bg-background px-2 py-1 border border-muted-foreground/30">
            {tag}
          </span>
        ))}
      </div>
      <a 
        href={project.url} 
        target="_blank" 
        rel="noreferrer"
        className="mt-auto text-xs font-pixel text-primary hover:text-accent flex items-center gap-2"
      >
        <ExternalLink className="w-3 h-3" /> VIEW_SOURCE
      </a>
    </motion.div>
  );
}

const PROJECTS = [
  {
    name: "Attendance System",
    desc: "Face-recognition-based attendance system.",
    url: "https://github.com/MustafaAhmed-star/Attendance-System",
    stars: 6,
    forks: 5,
    tags: ["Python", "OpenCV", "Face Recognition"]
  },
  {
    name: "SaaS Project",
    desc: "SaaS foundations template with auth, payments, and DB setup.",
    url: "https://github.com/MustafaAhmed-star/SaaS-Project",
    stars: 0,
    forks: 0,
    tags: ["Python", "Django", "PostgreSQL", "Docker", "Railway"]
  },
  {
    name: "Dj-Ecommerce",
    desc: "Micro e-commerce platform with real PayPal payments.",
    url: "https://github.com/MustafaAhmed-star/Dj-Ecommerce",
    stars: 0,
    forks: 0,
    tags: ["Django", "PayPal API", "Faker"]
  },
  {
    name: "Egreen-Store",
    desc: "Full e-commerce store backend with API endpoints and Stripe.",
    url: "https://github.com/MustafaAhmed-star/Egreen-Store",
    stars: 0,
    forks: 0,
    tags: ["Django REST", "Docker", "Stripe", "Bootstrap5"]
  },
  {
    name: "AttendanceSys-SpringBoot",
    desc: "Java/Spring Boot rewrite of the attendance system.",
    url: "https://github.com/MustafaAhmed-star/AttendanceSys-SpringBoot",
    stars: 0,
    forks: 0,
    tags: ["Java", "Spring Boot", "REST API"]
  },
  {
    name: "CRM System",
    desc: "Customer Relationship Management system built with JS.",
    url: "https://github.com/MustafaAhmed-star/CRM",
    stars: 0,
    forks: 0,
    tags: ["JavaScript", "HTML/CSS", "Frontend"]
  },
  {
    name: "Cinema Tickets API",
    desc: "REST API for a cinema ticketing system.",
    url: "https://github.com/MustafaAhmed-star/Cinema_Tickets-Api",
    stars: 0,
    forks: 0,
    tags: ["Django REST Framework", "Python", "API"]
  },
  {
    name: "Mongz",
    desc: "Recent active Python project utility.",
    url: "https://github.com/MustafaAhmed-star/Mongz",
    stars: 0,
    forks: 0,
    tags: ["Python", "Utility"]
  },
  {
    name: "Wedding Site",
    desc: "Interactive wedding invitation and RSVP site.",
    url: "https://github.com/MustafaAhmed-star/Wedding",
    stars: 0,
    forks: 1,
    tags: ["JavaScript", "HTML", "CSS"]
  },
  {
    name: "Digital Resume",
    desc: "HTML-based digital resume and portfolio template.",
    url: "https://github.com/MustafaAhmed-star/Digital-Resume",
    stars: 1,
    forks: 0,
    tags: ["HTML", "CSS"]
  }
];
