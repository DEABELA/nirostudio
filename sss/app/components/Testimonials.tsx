import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { useInView } from "./hooks/useInView";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Homeowner",
    image: "https://i.pravatar.cc/150?img=1",
    rating: 5,
    text: "Niro Studio transformed our dated home into a modern masterpiece. Their attention to detail and creative vision exceeded all our expectations. Highly recommend!",
  },
  {
    name: "Michael Chen",
    role: "Business Owner",
    image: "https://i.pravatar.cc/150?img=13",
    rating: 5,
    text: "Working with Niro Studio was an absolute pleasure. They managed our office redesign flawlessly, staying on budget and delivering stunning results that our team loves.",
  },
  {
    name: "Emily Rodriguez",
    role: "Apartment Owner",
    image: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    text: "I was amazed at how they maximized our small apartment space. Every corner is now functional and beautiful. True design experts!",
  },
];

export function Testimonials() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section className="py-24 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">
            Client Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all relative"
            >
              {/* Quote Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center shadow-lg"
              >
                <Quote className="w-8 h-8 text-white" />
              </motion.div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-white px-8 py-4 rounded-full shadow-lg">
            <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
            <span className="font-bold text-2xl text-gray-900">4.9/5</span>
            <span className="text-gray-600">from 500+ reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}