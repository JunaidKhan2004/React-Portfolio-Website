import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO, TechStart',
    avatar: '/avatar-1.jpg',
    content:
      'Working with this developer was an absolute pleasure. The attention to detail and creative solutions exceeded our expectations. Our new platform has received incredible feedback from users.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Product Manager, InnovateCo',
    avatar: '/avatar-2.jpg',
    content:
      "Delivered our project on time and the results speak for themselves—40% increase in user engagement. The technical expertise combined with design sensibility is truly rare to find.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Creative Director, DesignHub',
    avatar: '/avatar-3.jpg',
    content:
      'A rare combination of technical skill and design sensibility. Highly recommend for any digital project. The collaborative approach made the entire process smooth and enjoyable.',
    rating: 5,
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Founder, StartupXYZ',
    avatar: '/avatar-4.jpg',
    content:
      'Transformed our vision into reality. The website has become our strongest marketing asset. The ROI we have seen since launch has been phenomenal.',
    rating: 5,
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    const carousel = carouselRef.current;

    if (!section || !carousel) return;

    const ctx = gsap.context(() => {
      // Section header
      gsap.fromTo(
        '.testimonials-header',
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

      // Carousel container
      gsap.fromTo(
        carousel,
        { opacity: 0, rotateX: 30 },
        {
          opacity: 1,
          rotateX: 0,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
        }
      );

      // Navigation
      gsap.fromTo(
        '.testimonials-nav',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          delay: 0.5,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Auto-rotation
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrev = () => {
    goToSlide((activeIndex - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    goToSlide((activeIndex + 1) % testimonials.length);
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-portfolio-cyan/10 blur-3xl pointer-events-none" />

      <div className="container-portfolio relative z-10">
        {/* Section Header */}
        <div className="testimonials-header text-center max-w-2xl mx-auto mb-16 opacity-0">
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What Clients Say</h2>
        </div>

        {/* 3D Carousel */}
        <div
          ref={carouselRef}
          className="relative max-w-4xl mx-auto perspective-1000 opacity-0"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="relative preserve-3d min-h-[400px]">
            {testimonials.map((testimonial, index) => {
              const offset = index - activeIndex;
              const isActive = index === activeIndex;
              const isPrev = offset === -1 || (activeIndex === 0 && index === testimonials.length - 1);
              const isNext = offset === 1 || (activeIndex === testimonials.length - 1 && index === 0);

              let transform = 'translateX(-50%) translateZ(-500px) rotateY(0deg)';
              let opacity = 0;
              let zIndex = 0;

              if (isActive) {
                transform = 'translateX(-50%) translateZ(0) rotateY(0deg)';
                opacity = 1;
                zIndex = 10;
              } else if (isPrev) {
                transform = 'translateX(-120%) translateZ(-200px) rotateY(25deg)';
                opacity = 0.5;
                zIndex = 5;
              } else if (isNext) {
                transform = 'translateX(20%) translateZ(-200px) rotateY(-25deg)';
                opacity = 0.5;
                zIndex = 5;
              }

              return (
                <div
                  key={testimonial.id}
                  className="absolute top-0 left-1/2 w-full max-w-2xl transition-all duration-600 ease-expo-out"
                  style={{
                    transform,
                    opacity,
                    zIndex,
                  }}
                >
                  <div className="bg-white rounded-2xl shadow-card-hover p-8 lg:p-10">
                    {/* Quote Icon */}
                    <div className="mb-6">
                      <Quote className="w-10 h-10 text-portfolio-primary/20" />
                    </div>

                    {/* Content */}
                    <p className="text-lg lg:text-xl text-portfolio-text-dark leading-relaxed mb-8">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-14 h-14 rounded-full object-cover ring-2 ring-portfolio-primary/20"
                        />
                        <div>
                          <p className="font-semibold text-portfolio-text-dark">
                            {testimonial.name}
                          </p>
                          <p className="text-sm text-portfolio-text-light">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="flex gap-1">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 fill-portfolio-yellow text-portfolio-yellow animate-pulse-subtle"
                            style={{ animationDelay: `${i * 0.2}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="testimonials-nav flex items-center justify-center gap-4 mt-8 opacity-0">
            {/* Prev Button */}
            <button
              onClick={goToPrev}
              className="w-12 h-12 rounded-full bg-portfolio-gray-bg flex items-center justify-center text-portfolio-text-medium hover:bg-portfolio-primary hover:text-white hover:scale-110 transition-all duration-200 ease-elastic"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === activeIndex
                      ? 'bg-portfolio-primary w-8'
                      : 'bg-portfolio-border hover:bg-portfolio-text-light'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={goToNext}
              className="w-12 h-12 rounded-full bg-portfolio-gray-bg flex items-center justify-center text-portfolio-text-medium hover:bg-portfolio-primary hover:text-white hover:scale-110 transition-all duration-200 ease-elastic"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
