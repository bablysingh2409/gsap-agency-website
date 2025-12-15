"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Values() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeCard, setActiveCard] = useState(0);

  const values = [
    {
      number: "01",
      title: "Innovation",
      description:
        "We constantly push boundaries and embrace cutting-edge technologies to deliver solutions that stay ahead of the curve.",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10",
    },
    {
      number: "02",
      title: "Quality",
      description:
        "Excellence is not just a goal but our standard. Every project receives meticulous attention to detail and craftsmanship.",
      color: "from-pink-500 to-red-500",
      bgColor: "bg-pink-500/10",
    },
    {
      number: "03",
      title: "Collaboration",
      description:
        "We believe in the power of partnership. Your vision combined with our expertise creates extraordinary results.",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10",
    },
    {
      number: "04",
      title: "Transparency",
      description:
        "Open communication and honest relationships form the foundation of our work. You are always in the loop.",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/10",
    },
    {
      number: "05",
      title: "Impact",
      description:
        "We measure success by the tangible results we deliver and the positive change we create for your business.",
      color: "from-orange-500 to-yellow-500",
      bgColor: "bg-orange-500/10",
    },
    {
      number: "06",
      title: "Growth",
      description:
        "Continuous learning and improvement drive us forward. We grow alongside our clients and evolve with the industry.",
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-indigo-500/10",
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Animate title
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      });

      cardRefs.current.forEach((card, i) => {
        if (!card) return;

        const fromX = i % 3 === 0 ? -100 : i % 3 === 1 ? 0 : 100;
        const fromY = 100;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: fromX,
            y: fromY,
            rotationY: i % 2 === 0 ? -15 : 15,
            rotationX: -10,
            scale: 0.8,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
              onEnter: () => setActiveCard(i),
            },
            delay: (i % 3) * 0.15,
          }
        );

        // Add floating animation on hover
        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            y: -10,
            rotationY: 5,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            y: 0,
            rotationY: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="values"
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 dark:bg-purple-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300 dark:bg-pink-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-20 animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-blue-300 dark:bg-blue-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-20 animate-float" style={{ animationDelay: "4s" }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div ref={titleRef} className="text-center mb-16">
          <p className="text-purple-600 dark:text-purple-400 text-sm uppercase tracking-wider mb-2">
            Our
          </p>
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Values
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            The principles that guide everything we do and define who we are
          </p>
        </div>

        <div
          ref={cardsContainerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          style={{ perspective: "1000px" }}
        >
          {values.map((value, i) => (
            <div
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
              className="group relative overflow-hidden p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              style={{
                transformStyle: "preserve-3d",
                transform: "translateZ(0)",
              }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              ></div>

              <div
                className={`absolute -inset-1 bg-gradient-to-r ${value.color} rounded-3xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
              ></div>

              {/* Content container */}
              <div className="relative z-10">
                <div
                  className={`text-7xl font-bold bg-gradient-to-r ${value.color} bg-clip-text text-transparent opacity-20 group-hover:opacity-40 transition-opacity duration-500 mb-4`}
                >
                  {value.number}
                </div>

                {/* Title */}
                <h3
                  className={`text-2xl md:text-3xl font-bold mb-4 text-gray-800 dark:text-white group-hover:bg-gradient-to-r group-hover:${value.color} group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500`}
                >
                  {value.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors duration-500">
                  {value.description}
                </p>
              </div>

              {/* Decorative corner element */}
              <div
                className={`absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br ${value.color} rounded-full filter blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
              ></div>

              {/* Border animation */}
              <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-purple-500/20 transition-colors duration-500"></div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "500+", label: "Projects Completed", icon: "📊" },
            { number: "98%", label: "Client Satisfaction", icon: "⭐" },
            { number: "50+", label: "Team Members", icon: "👥" },
            { number: "10+", label: "Years Experience", icon: "🚀" },
          ].map((stat, i) => (
            <div
              key={i}
              className="text-center group cursor-pointer transform transition-all duration-300 hover:scale-110"
            >
              <div className="text-4xl mb-2 group-hover:scale-125 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}