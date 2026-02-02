import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const image = imageRef.current;
    const headline = headlineRef.current;
    const canvas = particlesRef.current;

    if (!section || !content || !image || !headline || !canvas) return;

    const ctx = gsap.context(() => {
      // Headline animation
      const headlineLines = headline.querySelectorAll('.headline-line');
      gsap.fromTo(
        headlineLines,
        { opacity: 0, x: -50, clipPath: 'inset(0 100% 0 0)' },
        {
          opacity: 1,
          x: 0,
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.8,
          stagger: 0.15,
          ease: 'expo.out',
          delay: 0.3,
        }
      );

      // Description animation
      gsap.fromTo(
        '.hero-description',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', delay: 0.8 }
      );

      // CTA buttons animation
      gsap.fromTo(
        '.hero-cta',
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'elastic.out(1, 0.5)', delay: 1 }
      );

      // Image 3D reveal
      gsap.fromTo(
        image,
        { opacity: 0, rotateY: 15, z: -100 },
        { opacity: 1, rotateY: 0, z: 0, duration: 1, ease: 'expo.out', delay: 0.5 }
      );

      // Floating shapes
      gsap.fromTo(
        '.floating-shape',
        { opacity: 0, y: 50, rotate: -10 },
        {
          opacity: 1,
          y: 0,
          rotate: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'elastic.out(1, 0.5)',
          delay: 1.2,
        }
      );

      // Logos bar
      gsap.fromTo(
        '.logos-bar',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out', delay: 1.4 }
      );

      // Scroll-triggered parallax
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.set(headline, { y: progress * -80 });
          gsap.set('.hero-description', { y: progress * -120 });
          gsap.set(image, { rotateY: progress * -8, scale: 1 - progress * 0.05 });
        },
      });
    }, section);

    // Particle animation
    const particleCtx = canvas.getContext('2d');
    if (!particleCtx) return;

    let animationId: number;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles.length = 0;
      const colors = ['rgba(0, 112, 160, 0.3)', 'rgba(44, 144, 201, 0.3)', 'rgba(204, 239, 246, 0.4)'];
      for (let i = 0; i < 25; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 3 + 1,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    const animateParticles = () => {
      particleCtx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, i) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        particleCtx.beginPath();
        particleCtx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        particleCtx.fillStyle = particle.color;
        particleCtx.fill();

        // Draw connections
        particles.slice(i + 1).forEach((other) => {
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            particleCtx.beginPath();
            particleCtx.moveTo(particle.x, particle.y);
            particleCtx.lineTo(other.x, other.y);
            particleCtx.strokeStyle = `rgba(0, 112, 160, ${0.1 * (1 - distance / 100)})`;
            particleCtx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animateParticles);
    };

    resizeCanvas();
    createParticles();
    animateParticles();

    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    });

    return () => {
      ctx.revert();
      cancelAnimationFrame(animationId);
    };
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-white via-white to-portfolio-cyan/20"
    >
      {/* Particle Canvas */}
      <canvas
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none z-0"
      />

      {/* Floating Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        <div className="floating-shape absolute top-[15%] left-[8%] w-16 h-16 rounded-full bg-portfolio-yellow/60 animate-float" />
        <div className="floating-shape absolute top-[25%] left-[5%] w-8 h-8 rounded-full bg-portfolio-pink/60 animate-float-delayed" />
        <div className="floating-shape absolute bottom-[20%] left-[12%] w-12 h-12 rounded-lg bg-portfolio-cyan/60 animate-float" style={{ animationDelay: '-3s' }} />
        <div className="floating-shape absolute top-[60%] right-[8%] w-20 h-20 rounded-full bg-portfolio-yellow/40 animate-float-slow" />
        <div className="floating-shape absolute bottom-[15%] right-[15%] w-10 h-10 rounded-lg bg-portfolio-pink/50 animate-float-delayed" style={{ animationDelay: '-4s' }} />
      </div>

      {/* Content */}
      <div className="container-portfolio relative z-20 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div ref={contentRef} className="max-w-xl">
            <div ref={headlineRef} className="mb-6">
              <h1 className="font-fraunces text-4xl sm:text-5xl lg:text-[58px] font-medium text-portfolio-text-dark leading-[1.1]">
                <span className="headline-line block">Crafting Digital</span>
                <span className="headline-line block">Experiences That</span>
                <span className="headline-line block text-portfolio-primary">
                  Inspire & Convert
                </span>
              </h1>
            </div>

            <p className="hero-description text-lg text-portfolio-text-light leading-relaxed mb-8 opacity-0">
              I&apos;m a creative developer and designer who transforms ideas into
              stunning digital realities. Let&apos;s build something extraordinary
              together.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Button
                onClick={() => scrollToSection('#projects')}
                className="hero-cta btn-primary group opacity-0"
              >
                View My Work
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-2" />
              </Button>
              <Button
                onClick={() => scrollToSection('#contact')}
                variant="outline"
                className="hero-cta btn-secondary opacity-0"
              >
                Get in Touch
              </Button>
            </div>

            {/* Logos Bar */}
            <div className="logos-bar opacity-0">
              <p className="text-sm text-portfolio-text-light mb-4">
                Trusted by innovative teams at
              </p>
              <div className="flex items-center gap-6 flex-wrap">
                {['Google', 'Meta', 'Spotify', 'Airbnb'].map((company) => (
                  <div
                    key={company}
                    className="flex items-center gap-1 text-portfolio-text-light/60 hover:text-portfolio-text-light transition-colors duration-200"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span className="font-medium text-sm">{company}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div
            ref={imageRef}
            className="relative perspective-1000 opacity-0 hidden lg:block"
          >
            <div className="relative preserve-3d">
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-card-hover transform transition-all duration-400 hover:scale-[1.03] hover:shadow-2xl">
                <img
                  src="/hero-portrait.jpg"
                  alt="Portrait"
                  className="w-full h-auto object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-portfolio-primary/20 to-transparent" />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-portfolio-yellow/80 animate-float" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-lg bg-portfolio-pink/80 animate-float-delayed" />

              {/* Stats Card */}
              <div className="absolute -bottom-6 -left-8 bg-white rounded-xl shadow-card p-4 animate-float" style={{ animationDelay: '-2s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-portfolio-primary/10 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-portfolio-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-portfolio-text-dark">50+</p>
                    <p className="text-sm text-portfolio-text-light">Projects</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />
    </section>
  );
}
