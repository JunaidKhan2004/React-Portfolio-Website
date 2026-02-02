import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Twitter, Dribbble, ArrowUp, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

const services = [
  'Web Development',
  'UI/UX Design',
  'Branding',
  'Creative Direction',
];

const socialLinks = [
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Dribbble, label: 'Dribbble', href: '#' },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      // Top border animation
      gsap.fromTo(
        '.footer-border',
        { width: '0%' },
        {
          width: '100%',
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 90%',
          },
        }
      );

      // Logo
      gsap.fromTo(
        '.footer-logo',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 85%',
          },
        }
      );

      // Tagline
      gsap.fromTo(
        '.footer-tagline',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          delay: 0.15,
          scrollTrigger: {
            trigger: footer,
            start: 'top 85%',
          },
        }
      );

      // Social icons
      gsap.fromTo(
        '.footer-social',
        { opacity: 0, scale: 0 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.06,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: footer,
            start: 'top 80%',
          },
        }
      );

      // Links
      gsap.fromTo(
        '.footer-link',
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 75%',
          },
        }
      );

      // Newsletter
      gsap.fromTo(
        '.footer-newsletter',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 70%',
          },
        }
      );

      // Bottom bar
      gsap.fromTo(
        '.footer-bottom',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          scrollTrigger: {
            trigger: footer,
            start: 'top 60%',
          },
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer ref={footerRef} className="bg-white relative overflow-hidden">
      {/* Gradient Top Border */}
      <div className="footer-border h-1 bg-gradient-to-r from-portfolio-primary via-portfolio-light to-portfolio-cyan mx-auto" style={{ width: '0%' }} />

      <div className="container-portfolio py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="footer-logo inline-flex items-center gap-2 font-fraunces text-2xl font-semibold text-portfolio-text-dark mb-4 opacity-0"
            >
              <Sparkles className="w-6 h-6 text-portfolio-primary" />
              Portfolio
            </a>
            <p className="footer-tagline text-portfolio-text-light mb-6 opacity-0">
              Creating digital experiences that inspire and convert.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="footer-social w-10 h-10 rounded-lg bg-portfolio-gray-bg flex items-center justify-center text-portfolio-text-medium hover:bg-portfolio-primary hover:text-white hover:scale-110 transition-all duration-200 ease-elastic opacity-0"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-fraunces text-lg font-medium text-portfolio-text-dark mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="footer-link text-portfolio-text-light hover:text-portfolio-primary hover:translate-x-1 transition-all duration-200 inline-block opacity-0"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-fraunces text-lg font-medium text-portfolio-text-dark mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="footer-link text-portfolio-text-light hover:text-portfolio-primary hover:translate-x-1 transition-all duration-200 inline-block cursor-default opacity-0">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter opacity-0">
            <h4 className="font-fraunces text-lg font-medium text-portfolio-text-dark mb-5">
              Stay Updated
            </h4>
            <p className="text-sm text-portfolio-text-light mb-4">
              Subscribe for latest updates and insights.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg border border-portfolio-border focus:border-portfolio-primary focus:ring-2 focus:ring-portfolio-primary/10 text-sm"
              />
              <Button className="btn-primary px-4">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom pt-8 border-t border-portfolio-border flex flex-col sm:flex-row items-center justify-between gap-4 opacity-0">
          <p className="text-sm text-portfolio-text-light">
            © 2024 Portfolio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm text-portfolio-text-light hover:text-portfolio-primary transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-portfolio-text-light hover:text-portfolio-primary transition-colors duration-200"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-portfolio-primary text-white shadow-button flex items-center justify-center hover:bg-portfolio-dark hover:scale-110 transition-all duration-200 ease-elastic z-40"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
