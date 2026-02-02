import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code2,
  FileType,
  Palette,
  Wind,
  Server,
  Database,
  GitBranch,
  Figma,
  Box,
  Layers,
  Lightbulb,
  Zap,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'React / Next.js', level: 95, icon: Code2 },
      { name: 'TypeScript', level: 90, icon: FileType },
      { name: 'HTML5 / CSS3', level: 95, icon: Palette },
      { name: 'Tailwind CSS', level: 90, icon: Wind },
    ],
  },
  {
    title: 'Backend & Tools',
    skills: [
      { name: 'Node.js', level: 85, icon: Server },
      { name: 'PostgreSQL', level: 80, icon: Database },
      { name: 'Git / GitHub', level: 90, icon: GitBranch },
      { name: 'Figma', level: 85, icon: Figma },
    ],
  },
  {
    title: 'Creative & Specialized',
    skills: [
      { name: 'Three.js / WebGL', level: 80, icon: Box },
      { name: 'GSAP / Framer Motion', level: 90, icon: Zap },
      { name: 'UI/UX Design', level: 85, icon: Layers },
      { name: 'Creative Direction', level: 75, icon: Lightbulb },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const skillsContainer = skillsRef.current;

    if (!section || !skillsContainer) return;

    const ctx = gsap.context(() => {
      // Section header
      gsap.fromTo(
        '.skills-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          },
        }
      );

      // Skill categories
      const categories = skillsContainer.querySelectorAll('.skill-category');
      categories.forEach((category, catIndex) => {
        // Category title
        gsap.fromTo(
          category.querySelector('.category-title'),
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: category,
              start: 'top 85%',
            },
          }
        );

        // Skill items
        const skillItems = category.querySelectorAll('.skill-item');
        skillItems.forEach((item, itemIndex) => {
          gsap.fromTo(
            item,
            { opacity: 0, scale: 0.8 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.4,
              delay: itemIndex * 0.1,
              ease: 'elastic.out(1, 0.5)',
              scrollTrigger: {
                trigger: category,
                start: 'top 80%',
              },
            }
          );

          // Progress bar
          const progressBar = item.querySelector('.progress-fill');
          const level = skillCategories[catIndex].skills[itemIndex].level;
          gsap.fromTo(
            progressBar,
            { width: '0%' },
            {
              width: `${level}%`,
              duration: 1.2,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: category,
                start: 'top 75%',
              },
            }
          );
        });
      });

      // Connecting lines SVG animation
      gsap.fromTo(
        '.connecting-lines path',
        { strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: skillsContainer,
            start: 'top 70%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-24 lg:py-32 bg-portfolio-gray-bg relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #0070a0 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container-portfolio relative z-10">
        {/* Section Header */}
        <div className="skills-header text-center max-w-2xl mx-auto mb-16 opacity-0">
          <span className="section-label">Expertise</span>
          <h2 className="section-title mb-4">Skills & Technologies</h2>
          <p className="text-lg text-portfolio-text-light">
            My toolkit for building exceptional digital experiences.
          </p>
        </div>

        {/* Skills Grid */}
        <div ref={skillsRef} className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {skillCategories.map((category, catIndex) => (
            <div key={category.title} className="skill-category">
              <h3 className="category-title font-fraunces text-xl font-medium text-portfolio-text-dark mb-6 flex items-center gap-2">
                <span
                  className="w-8 h-1 rounded-full"
                  style={{
                    backgroundColor:
                      catIndex === 0
                        ? '#0070a0'
                        : catIndex === 1
                        ? '#2c90c9'
                        : '#faea73',
                  }}
                />
                {category.title}
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="skill-item group opacity-0"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center group-hover:bg-portfolio-primary group-hover:text-white transition-colors duration-200">
                            <Icon className="w-4 h-4 text-portfolio-primary group-hover:text-white transition-colors duration-200" />
                          </div>
                          <span className="font-medium text-portfolio-text-dark">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-portfolio-primary">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-2 bg-white rounded-full overflow-hidden shadow-inner">
                        <div
                          className="progress-fill h-full rounded-full relative"
                          style={{
                            background: `linear-gradient(90deg, #0070a0 0%, #2c90c9 100%)`,
                            width: '0%',
                          }}
                        >
                          {/* Shimmer Effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Connecting Lines SVG */}
        <svg
          className="connecting-lines absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none hidden lg:block"
          style={{ maxWidth: '800px' }}
        >
          <path
            d="M 200 150 Q 400 100 600 150"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="2"
            strokeDasharray="1000"
            strokeDashoffset="1000"
            opacity="0.3"
          />
          <path
            d="M 200 300 Q 400 350 600 300"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="2"
            strokeDasharray="1000"
            strokeDashoffset="1000"
            opacity="0.3"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0070a0" />
              <stop offset="100%" stopColor="#2c90c9" />
            </linearGradient>
          </defs>
        </svg>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-portfolio-text-light mb-4">
            Always learning, always growing.
          </p>
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-card">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-portfolio-text-dark">
              Currently learning Rust & WebAssembly
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
