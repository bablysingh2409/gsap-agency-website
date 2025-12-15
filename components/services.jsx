"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef(null);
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
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&auto=format&fit-crop",
      color: "from-green-400 to-cyan-400",
    },
    {
      number: "02",
      title: "Web Development",
      shortTitle: "web development",
      description:
        "Your brand is more than a logo, it's the heart of how your audience connects with you.",
      image:
        "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&auto=format&fit-crop",
      color: "from-purple-400 to-pink-400",
    },
    {
      number: "03",
      title: "Brand Design",
      shortTitle: "Brand Design",
      description:
        "We blend design with technology to create websites that perform flawlessly.",
      image:
        "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&auto=format&fit-crop",
      color: "from-orange-400 to-red-400",
    },
    {
      number: "04",
      title: "Design Consulting",
      shortTitle: "Design Consulting",
      description:
        "We specialize in crafting seamless, user-centered experiences that work effortlessly.",
      image:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&auto=format&fit-crop",
      color: "from-blue-400 to-indigo-400",
    },
    {
      number: "05",
      title: "Content Strategy",
      shortTitle: "Content Strategy",
      description:
        "We craft compelling content that resonates with your audience and supports your goals.",
      image:
        "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&auto=format&fit-crop",
      color: "from-pink-400 to-rose-400",
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      // Setup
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

      cardRefs.current.forEach((card, i) => {
        if (i === services.length - 1) return;

        tl.to(card, {
          x: -500,
          rotation: 0,
          scale: 0.95,
          opacity: 0,
          ease: "power3.inOut",
          duration: 1,
        });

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
    });

    mm.add("(max-width: 1023px)", () => {
      cardRefs.current.forEach((card, i) => {
        const zigzagX = i % 2 === 0 ? -15 : 15;
        gsap.set(card, {
          x: zigzagX,
          y: i * 10,
          scale: 0.8, 
          rotation: i % 2 === 0 ? -2 : 2,
          opacity: 1,
          zIndex: services.length - i,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${services.length * window.innerHeight * 0.7}`, 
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

      cardRefs.current.forEach((card, i) => {
        if (i === services.length - 1) return;

        tl.to(card, {
          x: -250,
          rotation: 0,
          scale: 0.9,
          opacity: 0, // Ensure it fully disappears
          ease: "power3.inOut",
          duration: 1,
        });

        cardRefs.current.slice(i + 1).forEach((nextCard, j) => {
          tl.to(
            nextCard,
            {
              y: (i + j + 1) * 8, 
              scale: 0.8,
              duration: 0.6,
            },
            "<"
          );
        });
      });
    });

    return () => mm.revert();
  }, [services.length]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative min-h-screen bg-white dark:bg-gray-900 overflow-hidden"
    >
      <div className="container mx-auto px-4 flex items-center h-screen">
        
        <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-12 w-full">
          
          {/* Right side - Service List */}
          <div className="order-1 lg:order-2 flex flex-col justify-center space-y-1 py-4 lg:py-0">
            {/* Title and Intro Text */}
            <h2 className="text-4xl lg:text-7xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              Services
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 max-w-sm lg:max-w-lg">
              We craft tailored digital solutions that help brands stand out and
              grow with confidence.
            </p>

            {/* List of services -*/}
            <div className="space-y-4">
              {services.map((service, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-2 transition-all duration-500 ${
                    activeIndex === i
                      ? "opacity-100 scale-[1.05]" 
                      : "opacity-30 scale-100"
                  }`}
                >
                  <div className="w-8 h-0.5 bg-gray-400 dark:bg-gray-600"></div>
                  <h3
                    className={`text-lg md:text-xl lg:text-3xl font-bold transition-all duration-500 ${
                      activeIndex === i
                        ? "text-gray-600 dark:text-white"
                        : "text-gray-400 dark:text-gray-600"
                    }`}
                  >
                    {service.shortTitle}
                  </h3>
                </div>
              ))}
            </div>
          </div>
          
          {/* Left side - Stacked Cards  */}
          <div className="order-2 lg:order-1 relative h-[300px] lg:h-[600px] flex items-center justify-center pt-4 lg:pt-0">
            <div
              className="relative w-full max-w-[280px] h-[300px] lg:max-w-sm lg:h-[460px]"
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
                    {/* ... Card Content (image, gradient, text) remains the same ... */}
                    <img
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20`}
                    ></div>
                    <div className="relative h-full p-6 flex flex-col justify-between text-white"> {/* reduced p-8 to p-6 */}
                      <div className="text-6xl font-bold opacity-20 lg:text-8xl">
                        {service.number}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2 lg:text-3xl"> {/* reduced text-3xl to text-xl */}
                          {service.title}
                        </h3>
                        <p className="text-gray-300 text-xs leading-relaxed lg:text-sm"> {/* reduced text-sm to text-xs */}
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}