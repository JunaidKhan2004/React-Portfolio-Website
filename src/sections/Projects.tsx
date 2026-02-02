import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform Redesign',
    category: 'UI/UX Design',
    description:
      'Complete redesign of a major e-commerce platform, resulting in 40% increase in conversions.',
    tags: ['Figma', 'React', 'Design System'],
    image: '/project-1.jpg',
    color: '#0070a0',
  },
  {
    id: 2,
    title: 'SaaS Dashboard',
    category: 'Web Development',
    description:
      'Real-time analytics dashboard with data visualization and collaborative features.',
    tags: ['Next.js', 'D3.js', 'PostgreSQL'],
    image: '/project-2.jpg',
    color: '#2c90c9',
  },
  {
    id: 3,
    title: 'Mobile Banking App',
    category: 'App Design',
    description:
      'Intuitive mobile banking experience with focus on security and ease of use.',
    tags: ['UI Design', 'Prototyping', 'User Research'],
    image: '/project-3.jpg',
    color: '#1b9cca',
  },
  {
    id: 4,
    title: 'Creative Agency Website',
    category: 'Web Development',
    description:
      'Award-winning website for a creative agency with immersive animations.',
    tags: ['Three.js', 'GSAP', 'WebGL'],
    image: '/project-4.jpg',
    color: '#faea73',
  },
  {
    id: 5,
    title: 'AI Content Platform',
    category: 'Full Stack',
    description:
      'AI-powered content generation platform with custom ML integrations.',
    tags: ['Python', 'TensorFlow', 'React'],
    image: '/project-5.jpg',
    color: '#f7cedc',
  },
  {
    id: 6,
    title: 'Brand Identity System',
    category: 'Branding',
    description:
      'Comprehensive brand identity for a tech startup including guidelines and assets.',
    tags: ['Branding', 'Illustrator', 'Guidelines'],
    image: '/project-6.jpg',
    color: '#cceff6',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;

    if (!section || !grid) return;

    const ctx = gsap.context(() => {
      // Section header
      gsap.fromTo(
        '.projects-label',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.projects-headline',
        { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
        {
          opacity: 1,
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.7,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        '.projects-description',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );

      // Project cards 3D flip
      const cards = grid.querySelectorAll('.project-card');
      gsap.fromTo(
        cards,
        { opacity: 0, rotateY: -90 },
        {
          opacity: 1,
          rotateY: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 75%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-portfolio-cyan/10 to-transparent pointer-events-none" />

      <div className="container-portfolio relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="projects-label section-label opacity-0">Portfolio</span>
          <h2 className="projects-headline section-title mb-4 opacity-0">
            Featured Projects
          </h2>
          <p className="projects-description text-lg text-portfolio-text-light opacity-0">
            A selection of my recent work across web development, design, and
            creative coding.
          </p>
        </div>

        {/* Projects Grid */}
        <div
          ref={gridRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000"
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card group relative bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-350 ease-expo-out preserve-3d opacity-0"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                transform:
                  hoveredId === project.id
                    ? 'translateY(-12px)'
                    : 'translateY(0)',
              }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-expo-out group-hover:scale-[1.08]"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-350" />

                {/* View Project Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-350">
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-portfolio-text-dark transform translate-y-4 group-hover:translate-y-0 transition-transform duration-350 ease-expo-out">
                    <ExternalLink className="w-4 h-4" />
                    View Project
                  </div>
                </div>

                {/* Category Badge */}
                <div
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium text-white animate-float"
                  style={{
                    backgroundColor: project.color,
                    animationDuration: `${6 + project.id}s`,
                  }}
                >
                  {project.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-fraunces text-xl font-medium text-portfolio-text-dark mb-2 group-hover:text-portfolio-primary transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-sm text-portfolio-text-light mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-portfolio-gray-bg rounded text-xs font-medium text-portfolio-text-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Arrow */}
              <div className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-portfolio-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-350 ease-expo-out">
                <ArrowUpRight className="w-5 h-5 text-portfolio-primary" />
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-3 border-2 border-portfolio-primary text-portfolio-primary font-medium rounded-md hover:bg-portfolio-primary hover:text-white transition-all duration-200 group">
            View All Projects
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
