"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const services = [
    {
      number: "01",
      title: "UI/UX Design",
      shortTitle: "UI/UX Design",
      description:
        "We combine creativity with usability to design intuitive, engaging, and impactful digital experiences.",
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&auto=format&fit=crop",
      color: "from-green-400 to-cyan-400",
    },
    {
      number: "02",
      title: "Web Development",
      shortTitle: "web development",
      description:
        "Your brand is more than a logo, it's the heart of how your audience connects with you.",
      image:
        "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&auto=format&fit=crop",
      color: "from-purple-400 to-pink-400",
    },
    {
      number: "03",
      title: "Brand Design",
      shortTitle: "Brand Design",
      description:
        "We blend design with technology to create websites that perform flawlessly.",
      image:
        "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&auto=format&fit=crop",
      color: "from-orange-400 to-red-400",
    },
    {
      number: "04",
      title: "Design Consulting",
      shortTitle: "Design Consulting",
      description:
        "We specialize in crafting seamless, user-centered experiences that work effortlessly.",
      image:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&auto=format&fit=crop",
      color: "from-blue-400 to-indigo-400",
    },
    {
      number: "05",
      title: "Content Strategy",
      shortTitle: "Content Strategy",
      description:
        "We craft compelling content that resonates with your audience and supports your goals.",
      image:
        "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&auto=format&fit=crop",
      color: "from-pink-400 to-rose-400",
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${services.length * window.innerHeight}`,
          scrub: true,
          pin: true,
          pinSpacing: true,
          onUpdate: (self) => {
            const index = Math.min(
              Math.floor(self.progress * services.length),
              services.length - 1
            );
            setActiveIndex(index);
          },
        },
      });

      // Initial state for all cards
      cardRefs.current.forEach((card, i) => {
        const zigzagX = i % 2 === 0 ? -40 : 40;

        gsap.set(card, {
          x: zigzagX,
          y: i * 18,
          scale: 0.9,
          rotation: i % 2 === 0 ? -3 : 3,
          opacity: 1,
          zIndex: services.length - i,
        });
      });

      // Animate cards one by one
      cardRefs.current.forEach((card, i) => {
          if (i === services.length - 1) return; 
        tl.to(card, {
          x: -500,
          rotation: 0,
          scale: 0.95,
          ease: "power3.inOut",
          duration: 1,
        });

        // Move remaining cards slightly upward to maintain stack
        cardRefs.current.slice(i + 1).forEach((nextCard, j) => {
          tl.to(
            nextCard,
            {
              y: (i + j + 1) * 14,
              scale: 0.9,
              duration: 0.6,
            },
            "<"
          );
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative min-h-screen bg-white dark:bg-gray-900 overflow-hidden"
    >
      <div className="container mx-auto px-4 h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full">
          {/* Left side - Stacked Cards */}
          <div className="relative h-[600px] flex items-center justify-center">
            <div
              ref={cardsContainerRef}
              className="relative w-full max-w-sm h-[460px]"
            >
              {services.map((service, i) => (
                <div
                  key={i}
                  ref={(el) => (cardRefs.current[i] = el)}
                  className="absolute inset-0 w-full will-change-transform"
                  style={{
                    zIndex: services.length + i,
                  }}
                >
                  <div className="relative w-full h-full bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
                    {/* Background Image */}
                    <img
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />

                    {/* Gradient Overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20`}
                    ></div>

                    {/* Content */}
                    <div className="relative h-full p-8 flex flex-col justify-between text-white">
                      <div className="text-8xl font-bold opacity-20">
                        {service.number}
                      </div>

                      <div>
                        <h3 className="text-3xl font-bold mb-4">
                          {service.title}
                        </h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Service List */}
          <div className="flex flex-col justify-center space-y-2">
            <p className="text-purple-600 dark:text-purple-400 text-sm uppercase tracking-wider mb-4">
              OUR
            </p>
            <h2 className="text-5xl md:text-7xl font-bold mb-12 text-gray-900 dark:text-white">
              Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-lg">
              We craft tailored digital solutions that help brands stand out and
              grow with confidence.
            </p>

            <div className="space-y-6">
              {services.map((service, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-4 transition-all duration-500 ${
                    activeIndex === i
                      ? "opacity-100 scale-110"
                      : "opacity-30 scale-100"
                  }`}
                >
                  <div className="w-12 h-0.5 bg-gray-400 dark:bg-gray-600"></div>
                  <h3
                    className={`text-2xl md:text-3xl font-bold transition-all duration-500 ${
                      activeIndex === i
                        ? "text-gray-900 dark:text-white"
                        : "text-gray-400 dark:text-gray-600"
                    }`}
                  >
                    {service.shortTitle}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
