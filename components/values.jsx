"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Values() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const valuesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          toggleActions: "play reverse play reverse",
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      });

      valuesRef.current.forEach((value, i) => {
        gsap.from(value, {
          scrollTrigger: {
            trigger: value,
            start: "top 85%",
            toggleActions: 'play reverse play reverse'

          },
          opacity: 0,
          x: i % 2 === 0 ? -50 : 50,
          duration: 0.8,
          delay: i * 0.15,
          ease: "power3.out",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const values = [
    {
      number: "01",
      title: "Innovation",
      description:
        "We constantly push boundaries and embrace cutting-edge technologies to deliver solutions that stay ahead of the curve.",
      color: "from-purple-500 to-pink-500",
    },
    {
      number: "02",
      title: "Quality",
      description:
        "Excellence is not just a goal but our standard. Every project receives meticulous attention to detail and craftsmanship.",
      color: "from-pink-500 to-red-500",
    },
    {
      number: "03",
      title: "Collaboration",
      description:
        "We believe in the power of partnership. Your vision combined with our expertise creates extraordinary results.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      number: "04",
      title: "Transparency",
      description:
        "Open communication and honest relationships form the foundation of our work. You are always in the loop.",
      color: "from-green-500 to-emerald-500",
    },
    {
      number: "05",
      title: "Impact",
      description:
        "We measure success by the tangible results we deliver and the positive change we create for your business.",
      color: "from-orange-500 to-yellow-500",
    },
    {
      number: "06",
      title: "Growth",
      description:
        "Continuous learning and improvement drive us forward. We grow alongside our clients and evolve with the industry.",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <section
      id="values"
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900"
    >
      <div className="container mx-auto px-4">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Our Values
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            The principles that guide everything we do and define who we are
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, i) => (
            <div
              key={i}
              ref={(el) => (valuesRef.current[i] = el)}
              className="group relative overflow-hidden p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              {/* Background gradient on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              ></div>

              {/* Number */}
              <div
                className={`text-6xl font-bold bg-gradient-to-r ${value.color} bg-clip-text text-transparent opacity-20 mb-4`}
              >
                {value.number}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3
                  className="text-2xl font-bold mb-3 text-gray-800 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text"
                  style={{
                    backgroundImage: `linear-gradient(to right, ${value.color
                      .split(" ")[0]
                      .replace("from-", "var(--tw-gradient-stops)")})`,
                  }}
                >
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {value.description}
                </p>
              </div>

              {/* Decorative element */}
              <div
                className={`absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br ${value.color} rounded-full filter blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
              ></div>
            </div>
          ))}
        </div>

        {/* Stats section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "500+", label: "Projects Completed" },
            { number: "98%", label: "Client Satisfaction" },
            { number: "50+", label: "Team Members" },
            { number: "10+", label: "Years Experience" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
