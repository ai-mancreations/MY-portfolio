import {
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  ChangeEvent,
  FormEvent,
} from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  Sparkles,
  ArrowRight,
  Globe,
  BrainCircuit,
  X,
  Phone,
  Mail,
  LayoutDashboard,
  ExternalLink,
} from "lucide-react";

const GOOGLE_SCRIPT_URL = "YOUR_GOOGLE_SCRIPT_URL";

interface ProjectPreview {
  heading: string;
  description: string;
  features: string[];
}

interface PortfolioProject {
  title: string;
  category: string;
  image: string;
  desc: string;
  liveUrl: string;
  preview: ProjectPreview;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  budget: string;
  project: string;
  message: string;
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const [isContactVisible, setIsContactVisible] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const [submitMessage, setSubmitMessage] =
    useState("");

  const contactRef = useRef<HTMLDivElement | null>(
    null
  );

  const [mousePosition, setMousePosition] =
    useState({
      x: 0,
      y: 0,
    });

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    budget: "",
    project: "",
    message: "",
  });

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", mouseMove);

    return () => {
      window.removeEventListener(
        "mousemove",
        mouseMove
      );
    };
  }, []);

  useEffect(() => {
    if (isContactVisible) {
      const timer = setTimeout(() => {
        contactRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 250);

      return () => clearTimeout(timer);
    }
  }, [isContactVisible]);

  const revealContact = () => {
    setIsContactVisible(true);
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const name = e.target.name as keyof FormData;

    setFormData((prev) => ({
      ...prev,
      [name]: e.target.value,
    }));
  };

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    setSubmitMessage("");

    try {
      const response = await fetch(
        GOOGLE_SCRIPT_URL,
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      console.log(response);

      setSubmitMessage(
        "Project Request Submitted Successfully ✨"
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        budget: "",
        project: "",
        message: "",
      });
    } catch (error) {
      console.error(error);

      setSubmitMessage(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const services = [
    "Web Design",
    "Frontend Development",
    "UI/UX Design",
    "AI Automation",
    "Brand Identity",
    "SEO & Growth",
  ];

  const projects: PortfolioProject[] = [
    {
      title: "Nova AI Agency",
      category: "AI Automation + Branding",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop",
      desc:
        "Luxury AI automation experience crafted for startups and agencies.",
      liveUrl: "https://example.com",
      preview: {
        heading: "Nova AI Agency",
        description:
          "AI automation ecosystem with immersive futuristic branding.",
        features: [
          "AI Chatbot Systems",
          "Lead Automation",
          "Premium Dashboard",
        ],
      },
    },

    {
      title: "Urban Fashion Store",
      category: "Luxury E-Commerce",
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1400&auto=format&fit=crop",
      desc:
        "Luxury shopping experience with premium UI and mobile-first UX.",
      liveUrl: "https://example.com",
      preview: {
        heading:
          "Urban Fashion Experience",
        description:
          "High-end fashion storefront designed for conversions.",
        features: [
          "Luxury Product Pages",
          "Responsive UI",
          "Modern Checkout Flow",
        ],
      },
    },

    {
      title: "GrowthX Marketing",
      category: "Digital Marketing",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop",
      desc:
        "Performance-focused marketing system for scaling businesses.",
      liveUrl: "https://example.com",
      preview: {
        heading:
          "GrowthX Marketing",
        description:
          "SEO and growth-focused marketing dashboard ecosystem.",
        features: [
          "SEO Optimization",
          "Marketing Funnels",
          "Analytics Dashboard",
        ],
      },
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative font-sans isolate">
      {/* Cursor */}
      <motion.div
        animate={{
          x: mousePosition.x - 18,
          y: mousePosition.y - 18,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm z-[9999] pointer-events-none mix-blend-difference hidden md:block"
      />

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.18),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(99,102,241,0.16),transparent_30%)]" />

      {/* Navbar */}
      <motion.header
        initial={{
          opacity: 0,
          y: -60,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.9,
        }}
        className="sticky top-0 z-50 flex items-center justify-between px-8 md:px-16 py-6 bg-black/70 backdrop-blur-2xl border-b border-white/10"
      >
        <h1 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent">
          Satya Murthy Mallipudi
        </h1>

        <nav className="hidden md:flex items-center gap-10 text-sm text-white/70">
          <button
            onClick={() =>
              scrollToSection("services")
            }
            className="hover:text-white transition cursor-pointer"
          >
            Services
          </button>

          <button
            onClick={() =>
              scrollToSection("projects")
            }
            className="hover:text-white transition cursor-pointer"
          >
            Projects
          </button>

          <button
            onClick={() =>
              scrollToSection("about")
            }
            className="hover:text-white transition cursor-pointer"
          >
            About
          </button>

          <button
            onClick={revealContact}
            className="hover:text-white transition cursor-pointer"
          >
            Contact
          </button>
        </nav>
      </motion.header>

      {/* Hero */}
      <section className="relative z-10 px-8 md:px-20 py-28 grid lg:grid-cols-2 gap-20 items-center min-h-screen">
        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
        >
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-8"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />

            <span className="uppercase tracking-[0.3em] text-xs text-purple-300">
              Luxury Design Studio
            </span>
          </motion.div>

          <h2 className="text-6xl md:text-8xl font-black leading-[0.92] mb-8 bg-gradient-to-r from-white via-purple-200 to-indigo-300 bg-clip-text text-transparent">
            Building luxury digital experiences.
          </h2>

          <p className="text-white/65 text-lg leading-relaxed max-w-2xl mb-10">
            Premium websites, AI-powered
            products, branding systems, and
            high-converting experiences for
            modern businesses.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              onClick={() =>
                scrollToSection("projects")
              }
              className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-[1.03] transition-all duration-300 shadow-2xl shadow-purple-500/20 cursor-pointer flex items-center gap-2"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={revealContact}
              className="border border-white/20 px-8 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer"
            >
              Hire Me
            </button>
          </div>
        </motion.div>

        {/* Right Cards */}
        <div className="space-y-6">
          <motion.div
            whileHover={{
              scale: 1.02,
            }}
            className="bg-zinc-900/40 border border-white/10 rounded-3xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <BrainCircuit className="text-purple-400" />

              <h3 className="text-xl font-semibold">
                AI Automation
              </h3>
            </div>

            <p className="text-white/60">
              AI workflows and automation
              systems designed for scale.
            </p>
          </motion.div>

          <motion.div
            whileHover={{
              scale: 1.02,
            }}
            className="bg-zinc-900/40 border border-white/10 rounded-3xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Globe className="text-cyan-400" />

              <h3 className="text-xl font-semibold">
                Growth Strategy
              </h3>
            </div>

            <p className="text-white/60">
              SEO, digital growth, and premium
              marketing systems.
            </p>
          </motion.div>

          <motion.div
            whileHover={{
              scale: 1.02,
            }}
            className="bg-zinc-900/40 border border-white/10 rounded-3xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <LayoutDashboard className="text-pink-400" />

              <h3 className="text-xl font-semibold">
                Web Design
              </h3>
            </div>

            <p className="text-white/60">
              Modern luxury websites with
              immersive premium UI/UX.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="px-8 md:px-20 py-32 border-t border-white/10"
      >
        <h2 className="text-5xl font-black mb-14">
          Premium Services
        </h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.02,
                y: -8,
              }}
              className="bg-zinc-900/40 border border-white/10 rounded-[2rem] p-8 backdrop-blur-xl hover:border-purple-500/40 transition-all duration-500 cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl font-bold mb-8">
                0{index + 1}
              </div>

              <h3 className="text-3xl font-bold mb-5">
                {service}
              </h3>

              <p className="text-white/60 leading-relaxed">
                Premium digital solutions
                engineered with luxury
                aesthetics and scalable
                technologies.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="px-8 md:px-20 py-28 border-t border-white/10"
      >
        <h2 className="text-5xl font-black mb-16">
          Featured Projects
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.02,
              }}
              className="group bg-zinc-900/40 border border-white/10 rounded-[2rem] overflow-hidden backdrop-blur-xl hover:border-purple-500/40 transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-8">
                <p className="text-sm text-purple-300 mb-2">
                  {project.category}
                </p>

                <h3 className="text-3xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-white/60 leading-relaxed mb-8">
                  {project.desc}
                </p>

                <button
                  onClick={() =>
                    setSelectedProject(project)
                  }
                  className="inline-flex items-center gap-2 font-medium hover:text-purple-300 transition cursor-pointer"
                >
                  View Project
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="px-8 md:px-20 py-32 border-t border-white/10"
      >
        <div className="max-w-5xl">
          <p className="text-purple-300 uppercase tracking-[0.3em] text-sm mb-5">
            About Me
          </p>

          <h2 className="text-5xl md:text-7xl font-black mb-10 leading-tight">
            Creating premium digital
            experiences with modern
            technologies & luxury design
            systems.
          </h2>

          <p className="text-white/60 text-xl leading-relaxed">
            I help startups, agencies, and
            brands build immersive websites,
            AI systems, scalable frontend
            applications, and
            high-converting digital
            experiences.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 md:px-20 py-28 border-t border-white/10 text-center">
        <h2 className="text-5xl md:text-7xl font-black mb-8">
          Let’s build something extraordinary.
        </h2>

        <button
          onClick={revealContact}
          className="bg-white text-black px-10 py-5 rounded-2xl text-lg font-semibold hover:scale-[1.03] transition-all duration-300 shadow-2xl shadow-purple-500/20 cursor-pointer"
        >
          Start Your Project
        </button>
      </section>

      {/* Conditional Contact */}
      <AnimatePresence>
        {isContactVisible && (
          <motion.section
            id="contact"
            ref={contactRef}
            initial={{
              opacity: 0,
              y: 80,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: 50,
            }}
            transition={{
              duration: 0.8,
            }}
            className="px-8 md:px-20 pb-32"
          >
            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 text-left">
              {/* Contact Info */}
              <div className="bg-zinc-900/40 border border-white/10 rounded-[2rem] p-10 backdrop-blur-xl">
                <h3 className="text-4xl font-black mb-8">
                  Contact Details
                </h3>

                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-white/70">
                    <Phone className="text-purple-300" />

                    <div>
                      <p>7382722797</p>
                      <p>8688529938</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-white/70">
                    <Mail className="text-purple-300" />

                    <p>
                      satyamurthymallipudi@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                className="bg-zinc-900/40 border border-white/10 rounded-[2rem] p-10 backdrop-blur-xl space-y-6"
              >
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="text"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="text"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  placeholder="Project Budget"
                  className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="text"
                  name="project"
                  value={formData.project}
                  onChange={handleChange}
                  placeholder="Project Type"
                  className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none"
                />

                <textarea
                  rows={5}
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 outline-none resize-none"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-[1.02] transition-all duration-300 cursor-pointer disabled:opacity-60"
                >
                  {loading
                    ? "Sending Request..."
                    : "Send Project Request"}
                </button>

                {submitMessage && (
                  <p className="text-sm text-purple-300">
                    {submitMessage}
                  </p>
                )}
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            onClick={() =>
              setSelectedProject(null)
            }
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[100] flex items-center justify-center p-6"
          >
            <motion.div
              onClick={(e) =>
                e.stopPropagation()
              }
              initial={{
                scale: 0.9,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.9,
                opacity: 0,
              }}
              className="max-w-5xl w-full bg-zinc-900 border border-white/10 rounded-[2rem] overflow-hidden relative"
            >
              <button
                onClick={() =>
                  setSelectedProject(null)
                }
                className="absolute top-5 right-5 z-20 bg-white/10 hover:bg-white/20 transition p-3 rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid lg:grid-cols-2">
                <div className="h-[500px] overflow-hidden">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-10 flex flex-col justify-center">
                  <p className="uppercase tracking-[0.3em] text-sm text-purple-300 mb-5">
                    Project Preview
                  </p>

                  <h2 className="text-5xl font-black mb-6">
                    {
                      selectedProject.preview
                        .heading
                    }
                  </h2>

                  <p className="text-white/65 text-lg leading-relaxed mb-8">
                    {
                      selectedProject.preview
                        .description
                    }
                  </p>

                  <div className="space-y-4 mb-10">
                    {selectedProject.preview.features.map(
                      (
                        feature,
                        idx
                      ) => (
                        <div
                          key={idx}
                          className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4"
                        >
                          ✦ {feature}
                        </div>
                      )
                    )}
                  </div>

                  <a
                    href={
                      selectedProject.liveUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-black px-8 py-4 rounded-2xl font-semibold w-fit hover:scale-105 transition inline-flex items-center gap-2 cursor-pointer"
                  >
                    Visit Official Website

                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}