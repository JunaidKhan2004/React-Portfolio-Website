import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, Clock, Send, Github, Linkedin, Twitter, Dribbble, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@portfolio.com',
    href: 'mailto:hello@portfolio.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'San Francisco, CA',
    href: '#',
  },
  {
    icon: Clock,
    label: 'Availability',
    value: 'Open for freelance',
    href: '#',
  },
];

const socialLinks = [
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Dribbble, label: 'Dribbble', href: '#' },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');

  useEffect(() => {
    const section = sectionRef.current;
    const form = formRef.current;

    if (!section || !form) return;

    const ctx = gsap.context(() => {
      // Label typewriter
      gsap.fromTo(
        '.contact-label',
        { opacity: 0, width: 0 },
        {
          opacity: 1,
          width: 'auto',
          duration: 0.4,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          },
        }
      );

      // Headline
      gsap.fromTo(
        '.contact-headline span',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
        }
      );

      // Description
      gsap.fromTo(
        '.contact-description',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );

      // Contact items
      gsap.fromTo(
        '.contact-item',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
          },
        }
      );

      // Social icons
      gsap.fromTo(
        '.social-icon',
        { opacity: 0, scale: 0 },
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

      // Form container
      gsap.fromTo(
        '.form-container',
        { opacity: 0, x: 50, rotateY: 10 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );

      // Form fields
      gsap.fromTo(
        '.form-field',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 75%',
          },
        }
      );

      // Submit button
      gsap.fromTo(
        '.form-submit',
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: form,
            start: 'top 60%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');

    // Simulate form submission
    setTimeout(() => {
      setFormState('success');
    }, 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 lg:py-32 bg-portfolio-gray-bg relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-portfolio-cyan/20 to-transparent pointer-events-none" />

      <div className="container-portfolio relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Content */}
          <div>
            <span className="contact-label section-label inline-block overflow-hidden whitespace-nowrap opacity-0">
              Get in Touch
            </span>

            <h2 className="contact-headline section-title mb-6">
              {'Let\'s Create Something Amazing Together'.split(' ').map((word, i) => (
                <span key={i} className="inline-block mr-2 opacity-0">
                  {word}
                </span>
              ))}
            </h2>

            <p className="contact-description text-lg text-portfolio-text-light mb-10 opacity-0">
              Have a project in mind? I&apos;d love to hear about it. Send me a
              message and let&apos;s start the conversation.
            </p>

            {/* Contact Info */}
            <div className="space-y-5 mb-10">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="contact-item flex items-center gap-4 group opacity-0"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center group-hover:bg-portfolio-primary group-hover:text-white transition-colors duration-200">
                      <Icon className="w-5 h-5 text-portfolio-primary group-hover:text-white transition-colors duration-200" />
                    </div>
                    <div>
                      <p className="text-sm text-portfolio-text-light">
                        {item.label}
                      </p>
                      <p className="font-medium text-portfolio-text-dark group-hover:text-portfolio-primary transition-colors duration-200">
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm text-portfolio-text-light mb-4">
                Follow me on
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className="social-icon w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-portfolio-text-medium hover:bg-portfolio-primary hover:text-white hover:scale-110 hover:rotate-[10deg] transition-all duration-200 ease-elastic opacity-0"
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="form-container perspective-1000 opacity-0">
            <div className="bg-white rounded-2xl shadow-card p-8 lg:p-10 preserve-3d">
              {formState === 'success' ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="font-fraunces text-2xl font-medium text-portfolio-text-dark mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-portfolio-text-light">
                    Thank you for reaching out. I&apos;ll get back to you soon.
                  </p>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  <div className="form-field opacity-0">
                    <label className="block text-sm font-medium text-portfolio-text-dark mb-2">
                      Name
                    </label>
                    <Input
                      type="text"
                      placeholder="Your name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-portfolio-border focus:border-portfolio-primary focus:ring-2 focus:ring-portfolio-primary/10 transition-all duration-200"
                    />
                  </div>

                  <div className="form-field opacity-0">
                    <label className="block text-sm font-medium text-portfolio-text-dark mb-2">
                      Email
                    </label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-portfolio-border focus:border-portfolio-primary focus:ring-2 focus:ring-portfolio-primary/10 transition-all duration-200"
                    />
                  </div>

                  <div className="form-field opacity-0">
                    <label className="block text-sm font-medium text-portfolio-text-dark mb-2">
                      Subject
                    </label>
                    <Select>
                      <SelectTrigger className="w-full px-4 py-3 rounded-lg border border-portfolio-border focus:border-portfolio-primary focus:ring-2 focus:ring-portfolio-primary/10">
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="project">Project Inquiry</SelectItem>
                        <SelectItem value="collaboration">Collaboration</SelectItem>
                        <SelectItem value="general">General Question</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="form-field opacity-0">
                    <label className="block text-sm font-medium text-portfolio-text-dark mb-2">
                      Message
                    </label>
                    <Textarea
                      placeholder="Tell me about your project..."
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-portfolio-border focus:border-portfolio-primary focus:ring-2 focus:ring-portfolio-primary/10 transition-all duration-200 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={formState === 'loading'}
                    className="form-submit btn-primary w-full opacity-0"
                  >
                    {formState === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
