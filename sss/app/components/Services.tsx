import { motion } from "motion/react";
import { Home, Building2, Lightbulb, Ruler, Sofa, Sparkles, Trees, MessageSquare, Palette } from "lucide-react";
import { useInView } from "./hooks/useInView";

const services = [
  {
    icon: Home,
    title: "Residential Design",
    description:
      "Create your dream home with personalized interior solutions tailored to your lifestyle and preferences.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Building2,
    title: "Commercial Design",
    description:
      "Professional workspace design that enhances productivity, reflects your brand, and impresses clients.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Sparkles,
    title: "Full Renovation",
    description:
      "Complete transformation from concept to completion with our end-to-end renovation services.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Ruler,
    title: "Space Planning",
    description:
      "Optimize your layout for maximum functionality and flow with our expert space planning services.",
    color: "from-purple-500 to-indigo-500",
  },
  {
    icon: Lightbulb,
    title: "Lighting Design",
    description:
      "Strategic lighting solutions that transform ambiance and highlight your space's best features.",
    color: "from-yellow-500 to-amber-500",
  },
  {
    icon: Sofa,
    title: "Furniture Selection",
    description:
      "Curate the perfect furniture pieces that blend style, comfort, and functionality seamlessly.",
    color: "from-rose-500 to-pink-500",
  },
  {
    icon: Palette,
    title: "Decor Selection",
    description:
      "Carefully chosen decorative elements and accessories that add personality and complete your space.",
    color: "from-fuchsia-500 to-purple-500",
  },
  {
    icon: Trees,
    title: "Landscape Design",
    description:
      "Extend your living space outdoors with beautiful landscape designs that complement your interior.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: MessageSquare,
    title: "Consultation",
    description:
      "Expert design advice and guidance to help you make informed decisions for your project.",
    color: "from-orange-500 to-red-500",
  },
];

export function Services() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">
            What We Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive interior design solutions tailored to bring your
            vision to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
            >
              {/* Background gradient on hover */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.05 }}
                className={`absolute inset-0 bg-gradient-to-br ${service.color}`}
              />

              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg`}
              >
                <service.icon className="w-8 h-8 text-white" />
              </motion.div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-gray-600 mb-6">
            Not sure which service you need?
          </p>
          <button
            onClick={() => {
              const element = document.getElementById("contact");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-amber-600 text-white px-8 py-4 rounded-full hover:bg-amber-700 transition-all hover:scale-105 shadow-lg"
          >
            Schedule a Free Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
}