import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, Code2, Palette, Layers, Server, Box, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'React & Next.js', icon: Code2 },
  { name: 'TypeScript', icon: Layers },
  { name: 'UI/UX Design', icon: Palette },
  { name: 'Node.js', icon: Server },
  { name: 'Three.js', icon: Box },
  { name: 'Creative Direction', icon: Lightbulb },
];

const stats = [
  { value: 50, suffix: '+', label: 'Projects Completed' },
  { value: 8, suffix: '', label: 'Years Experience' },
  { value: 30, suffix: '+', label: 'Happy Clients' },
  { value: 15, suffix: '', label: 'Awards Won' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const statsSection = statsRef.current;

    if (!section || !image || !content || !statsSection) return;

    const ctx = gsap.context(() => {
      // Section label typewriter effect
      gsap.fromTo(
        '.about-label',
        { opacity: 0, width: 0 },
        {
          opacity: 1,
          width: 'auto',
          duration: 0.6,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          },
        }
      );

      // Headline word animation
      const words = content.querySelectorAll('.headline-word');
      gsap.fromTo(
        words,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
        }
      );

      // Body paragraphs
      gsap.fromTo(
        '.about-paragraph',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );

      // Skill tags
      gsap.fromTo(
        '.skill-tag',
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
          },
        }
      );

      // CTA button
      gsap.fromTo(
        '.about-cta',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 55%',
          },
        }
      );

      // Image 3D reveal
      gsap.fromTo(
        image,
        { opacity: 0, rotateY: -20, x: -60 },
        {
          opacity: 1,
          rotateY: 0,
          x: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
        }
      );

      // Parallax on scroll
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.set(image, { y: 30 - progress * 60 });
          gsap.set(content, { y: -progress * 50 });
        },
      });

      // Stats section
      gsap.fromTo(
        statsSection,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: statsSection,
            start: 'top 85%',
          },
        }
      );

      // Counter animation
      const counters = statsSection.querySelectorAll('.stat-value');
      counters.forEach((counter, index) => {
        const target = stats[index].value;
        gsap.fromTo(
          counter,
          { textContent: 0 },
          {
            textContent: target,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: statsSection,
              start: 'top 80%',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      <div className="container-portfolio">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div ref={imageRef} className="relative perspective-1000 order-2 lg:order-1 opacity-0">
            <div className="relative preserve-3d lg:-ml-10">
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-400">
                <img
                  src="/about-portrait.jpg"
                  alt="About"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-portfolio-primary/10 to-transparent" />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-portfolio-cyan/60 animate-float" />
              <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-lg bg-portfolio-yellow/60 animate-float-delayed" />

              {/* Experience Badge */}
              <div className="absolute top-1/2 -right-4 lg:-right-8 transform -translate-y-1/2 bg-white rounded-xl shadow-card p-4 animate-pulse-subtle">
                <div className="text-center">
                  <p className="text-3xl font-bold text-portfolio-primary">8+</p>
                  <p className="text-sm text-portfolio-text-light">Years Exp.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div ref={contentRef} className="order-1 lg:order-2">
            <span className="about-label section-label inline-block overflow-hidden whitespace-nowrap opacity-0">
              About Me
            </span>

            <h2 className="section-title mb-6">
              {'Passionate About Creating Meaningful Digital Experiences'.split(' ').map((word, i) => (
                <span key={i} className="headline-word inline-block mr-2 opacity-0">
                  {word}
                </span>
              ))}
            </h2>

            <p className="about-paragraph text-body mb-4 opacity-0">
              With over 8 years of experience in web development and design, I&apos;ve
              had the privilege of working with startups, agencies, and Fortune 500
              companies. My approach combines technical expertise with creative
              thinking to deliver solutions that not only look beautiful but drive
              real business results.
            </p>

            <p className="about-paragraph text-body mb-8 opacity-0">
              I believe in the power of clean code, user-centered design, and
              continuous learning. Every project is an opportunity to push
              boundaries and create something unique.
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-3 mb-8">
              {skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={skill.name}
                    className="skill-tag flex items-center gap-2 px-4 py-2 bg-portfolio-gray-bg rounded-full text-sm font-medium text-portfolio-text-medium hover:bg-portfolio-primary hover:text-white hover:scale-110 hover:shadow-button transition-all duration-200 ease-elastic cursor-default opacity-0"
                    style={{ animationDelay: `${index * 0.5}s` }}
                  >
                    <Icon className="w-4 h-4" />
                    {skill.name}
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <Button className="about-cta btn-primary opacity-0">
              <Download className="w-4 h-4" />
              Download Resume
            </Button>
          </div>
        </div>

        {/* Stats Bar */}
        <div
          ref={statsRef}
          className="mt-20 lg:mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 lg:p-12 bg-portfolio-gray-bg rounded-2xl opacity-0"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl lg:text-4xl font-bold text-portfolio-primary mb-2">
                <span className="stat-value">0</span>
                {stat.suffix}
              </p>
              <p className="text-sm text-portfolio-text-light">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
