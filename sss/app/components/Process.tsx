import { motion } from "motion/react";
import { MessageCircle, Palette, Hammer, CheckCircle } from "lucide-react";
import { useInView } from "./hooks/useInView";

const steps = [
  {
    icon: MessageCircle,
    title: "Consultation",
    description:
      "We start with a detailed discussion to understand your vision, needs, and budget.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Palette,
    title: "Design & Planning",
    description:
      "Our team creates detailed designs and 3D renderings for your approval.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Hammer,
    title: "Implementation",
    description:
      "We manage the entire execution process with our trusted network of professionals.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: CheckCircle,
    title: "Final Reveal",
    description:
      "Experience your transformed space and enjoy the result of our collaboration.",
    color: "from-emerald-500 to-teal-500",
  },
];

export function Process() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="process" className="py-24 bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">
            How We Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Our Process
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A seamless journey from concept to completion
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 via-orange-500 to-emerald-500 transform -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-gray-800 rounded-2xl p-8 hover:bg-gray-750 transition-all hover:shadow-2xl relative z-10">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                    {index + 1}
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.2 + 0.3 }}
                    className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20"
                  >
                    <div className="w-8 h-8 bg-gray-800 rotate-45 border-r-2 border-t-2 border-gray-700" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline for mobile */}
        <div className="lg:hidden mt-12">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 via-orange-500 to-emerald-500" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <button
            onClick={() => {
              const element = document.getElementById("contact");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-amber-600 text-white px-8 py-4 rounded-full hover:bg-amber-700 transition-all hover:scale-105 shadow-lg"
          >
            Begin Your Journey
          </button>
        </motion.div>
      </div>
    </section>
  );
}
