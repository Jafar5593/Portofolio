"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Phone,
  Mail,
  MapPin,
  Download,
  Calendar,
  Briefcase,
  User,
  ChevronDown,
  MessageCircle,
  GraduationCap,
  Globe,
} from "lucide-react";

const skills = [
  { name: "AutoCAD", level: 80, category: "Design" },
  { name: "SolidWorks", level: 90, category: "3D Modeling" },
  { name: "Autodesk Inventor", level: 90, category: "3D Modeling" },
  { name: "Visio Pro", level: 90, category: "Documentation" },
  { name: "Adobe Creative Cloud", level: 80, category: "Graphics" },
  { name: "MS Office", level: 80, category: "Productivity" },
];

const experience = [
  {
    period: "2022 - Present",
    company: "PT. Haneda Engineering Indonesia",
    role: "Mechanical & Electrical Design",
    location: "Indonesia",
    description:
      "Design automation machine layouts, jigs, control panels, and electrical wiring schematics.
      Communicate directly with customers to clarify technical requirements and machine specifications before the design process starts.
      Coordinate with customer engineering teams, maintenance personnel, and internal departments so that design requirements are properly addressed.
      ",
    highlights: [
      "Machine Design",
      "Panel Control",
      "Documentation",
      "Process Flow",
    ],
  },
  {
    period: "2019 - 2020",
    company: "Hsinchong Machinery Co., Ltd",
    role: "Die Stamping Engineer",
    location: "Taiwan",
    description:
      "Learn how to make dies stamping, repair of dies stamp, how to design die stamping. Learning workflow company and culture",
    highlights: [
      "Die Stamping Design",
      "Equipment Repair",
      "Process Optimization",
    ],
  },
  {
    period: "2018 - 2020",
    company: "PT. Indosafety Sentosa Industry",
    role: "Process Engineer",
    location: "Indonesia",
    description:
      "Trial new project, Improvement existing project, Improvement workflow, Endurance process to know limit of workpiece, die stamp & other",
    highlights: [
      "Project Management",
      "Process Improvement",
      "Quality Testing",
    ],
  },
];

const portfolioProjects = [
  {
    title: "Industrial Machine Assembly",
    category: "SolidWorks Design",
    description:
      "Advanced automated manufacturing system featuring multi-station assembly line with integrated pneumatic systems, conveyor mechanisms, and precision control components. Complete 3D assembly design showcasing complex mechanical integration and industrial automation solutions.",
    image: "/images/industrial-machine-assembly-new.png",
    technologies: [
      "SolidWorks",
      "3D Modeling",
      "Assembly Design",
      "Mechanical Engineering",
      "Automation Systems",
    ],
    highlights: [
      "Multi-station automation",
      "Pneumatic integration",
      "Conveyor systems",
      "Complex assembly design",
      "Industrial enclosure",
    ],
  },
  {
    title: "Electrical Panel Design",
    category: "Autodesk Inventor Design",
    description:
      "Comprehensive electrical panel design including detailed schematics, component layouts, and 3D assembly models. Features cable management, circuit breaker arrangements, and complete wiring documentation for production implementation.",
    image: "/images/electrical-panel-3d.png",
    technologies: [
      "AutoCAD Electrical",
      "Autodesk Inventor",
      "3D Modeling",
      "Electrical Design",
    ],
    highlights: [
      "Electrical schematics",
      "3D panel assembly",
      "Component specification",
      "Production documentation",
    ],
    gallery: [
      "/images/electrical-panel-3d.png",
      "/images/electrical-panel-schematic.png",
    ],
  },
  {
    title: "Manufacturing Jig Design",
    category: "SolidWorks & Inventor",
    description:
      "Custom jig and fixture design with detailed bill of materials and 2D fabrication drawings for production transfer.",
    image: "/images/manufacturing-jig-solidworks.png",
    technologies: [
      "SolidWorks",
      "Autodesk Inventor",
      "BOM Creation",
      "2D Drafting",
    ],
    highlights: [
      "Precision tooling",
      "Manufacturing optimization",
      "Cost reduction",
    ],
  },
  {
    title: "Electrical Wiring Diagram",
    category: "AutoCAD Electrical",
    description:
      "Comprehensive electrical wiring diagrams and circuit schematics featuring control systems, power distribution, and component interconnections. Detailed electrical drawings with proper symbols, wire numbering, and connection specifications for industrial automation systems.",
    image: "/images/electrical-wiring-diagram.png",
    technologies: [
      "AutoCAD Electrical",
      "Circuit Design",
      "Electrical Schematics",
      "Control Systems",
    ],
    highlights: [
      "Circuit schematics",
      "Wire numbering",
      "Component specifications",
      "Control system design",
    ],
  },
  {
    title: "Pneumatic System Design",
    category: "AutoCAD",
    description:
      "Detailed pneumatic diagrams and system layouts based on customer specifications and reference drawings.",
    technologies: ["AutoCAD", "Pneumatic Systems", "Technical Drawing"],
    highlights: [
      "System integration",
      "Customer specifications",
      "Technical accuracy",
    ],
  },
  {
    title: "User's Guide",
    category: "Technical Documentation",
    description:
      "Comprehensive repair and maintenance instruction manuals featuring detailed 3D CAD illustrations, step-by-step procedures, and safety guidelines for industrial equipment servicing.",
    image: "/images/users-guide.jpg",
    technologies: [
      "Technical Writing",
      "3D CAD Illustration",
      "SolidWorks",
      "Documentation Design",
    ],
    highlights: [
      "Step-by-step instructions",
      "3D visual guides",
      "Safety protocols",
      "Maintenance procedures",
    ],
  },
];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "hero",
        "about",
        "skills",
        "portfolio",
        "experience",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openWhatsAppChat = () => {
    const message =
      "Hello Abdul Jafar! I'm interested in discussing an industrial engineering project with you.";
    const whatsappUrl = `https://wa.me/628995473033?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold text-slate-800"
            ></motion.div>
            <div className="hidden md:flex space-x-6">
              {["About", "Skills", "Portfolio", "Experience", "Contact"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                      activeSection === item.toLowerCase()
                        ? "text-blue-600"
                        : "text-slate-600"
                    }`}
                  >
                    {item}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </motion.div>

        <div className="container mx-auto px-4 z-10">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <div className="w-32 h-32 mx-auto mb-6 relative">
                <img
                  src="/images/profile-photo-circular.png"
                  alt="Abdul Jafar - Industrial Engineer"
                  className="w-full h-full object-cover shadow-xl border-4 border-white rounded-full"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-4 uppercase">
                ABDUL JAFAR
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 mb-6">
                Mechanical & Electrical Design Engineer
              </p>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-8">
                Ready to collaborate on your next industrial engineering
                project. Let's connect and build something amazing together!
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700"
                onClick={openWhatsAppChat}
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Chat on WhatsApp
              </Button>
              <Button
                onClick={() => {
                  const link = document.createElement("a");
                  link.href =
                    "https://drive.google.com/uc?export=download&id=1bSmPe0GFAx9w6uz38PAZ9OfCIhBOZULr";
                  link.download = "Abdul_Jafar_CV.pdf";
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
              >
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </Button>
            </motion.div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="h-6 w-6 text-slate-400" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-800 mb-4">About Me</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Left Side - About Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="p-6">
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <User className="h-5 w-5 text-blue-600" />
                      <span className="font-semibold">33 years old</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Briefcase className="h-5 w-5 text-blue-600" />
                      <span className="font-semibold">5+ years experience</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-blue-600" />
                      <span className="font-semibold">
                        Karawang, Jawa Barat
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 space-y-4">
                    <p className="text-slate-700 leading-relaxed">
                      Mechanical and electrical design engineer with 5+ years in
                      manufacturing, specializing in automation machine layouts,
                      jigs, control panels, and wiring schematics. Experienced
                      in turning customer requirements into machine designs and
                      delivering operation manuals and maintenance checkpoints
                      that guide customer maintenance teams.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      Skilled in solving technical problems through root cause
                      analysis. Background in stamping die engineering,
                      including an assignment at a head factory in Taiwan.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Right Side - Education & Languages */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card className="p-6">
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <GraduationCap className="h-5 w-5 text-blue-600" />
                    <h3 className="font-bold text-lg text-slate-800">
                      Education
                    </h3>
                  </div>
                  <div className="space-y-4">
                    <div className="pb-4 border-b border-slate-200">
                      <p className="font-semibold text-slate-800">
                        Bachelor of Industrial Engineering
                      </p>
                      <p className="text-sm text-slate-600">
                        University of Singaperbangsa Karawang
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">
                        Automotive Technician
                      </p>
                      <p className="text-sm text-slate-600">
                        SMK Negeri 1 Karawang
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <Globe className="h-5 w-5 text-blue-600" />
                    <h3 className="font-bold text-lg text-slate-800">
                      Languages
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-700">Indonesia</span>
                      <Badge
                        variant="secondary"
                        className="bg-blue-100 text-blue-800"
                      >
                        Native
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-700">English</span>
                      <Badge
                        variant="secondary"
                        className="bg-blue-100 text-blue-800"
                      >
                        Basic
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-700">Mandarin</span>
                      <Badge
                        variant="secondary"
                        className="bg-blue-100 text-blue-800"
                      >
                        Basic
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-700">Japan</span>
                      <Badge
                        variant="secondary"
                        className="bg-blue-100 text-blue-800"
                      >
                        N5
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Skills</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-800">
                    {skill.name}
                  </span>
                  <span className="text-sm text-slate-500">
                    {skill.category}
                  </span>
                </div>
                <Progress value={skill.level} className="h-3" />
                <div className="text-right text-sm text-slate-500">
                  {skill.level}%
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Portfolio
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
              Showcasing my engineering projects and technical expertise across
              various CAD platforms and industrial applications.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {portfolioProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                  {project.image && (
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-blue-600 text-white">
                          {project.category}
                        </Badge>
                      </div>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-xl text-slate-800">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-slate-600 leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-slate-700 mb-2">
                        Key Highlights:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.highlights.map((highlight, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="text-xs"
                          >
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-700 mb-2">
                        Technologies Used:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <Badge
                            key={idx}
                            variant="secondary"
                            className="text-xs"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-800 mb-4">
              Experience
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </motion.div>

          <div className="space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <CardTitle className="text-xl text-slate-800">
                          {exp.company}
                        </CardTitle>
                        <CardDescription className="text-lg font-medium text-blue-600">
                          {exp.role}
                        </CardDescription>
                      </div>
                      <div className="flex items-center space-x-4 mt-2 md:mt-0">
                        <Badge
                          variant="outline"
                          className="flex items-center space-x-1"
                        >
                          <Calendar className="h-3 w-3" />
                          <span>{exp.period}</span>
                        </Badge>
                        <Badge
                          variant="outline"
                          className="flex items-center space-x-1"
                        >
                          <MapPin className="h-3 w-3" />
                          <span>{exp.location}</span>
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.map((highlight, idx) => (
                        <Badge key={idx} variant="secondary">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
              Ready to collaborate on your next industrial engineering project?
              I'd love to hear from you and discuss how we can work together.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Phone</h3>
              <p className="text-slate-800">0899-547-3033</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-slate-800">abduljafar5593@gmail.com</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Location</h3>
              <p className="text-slate-800">Karawang, Jawa Barat</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="flex justify-center space-x-4">
              <Button
                variant="outline"
                size="lg"
                className="text-slate-900 border-slate-900 hover:bg-slate-900 hover:text-white bg-transparent"
                onClick={() =>
                  window.open(
                    "mailto:abduljafar5593@gmail.com?subject=Industrial Engineering Project Inquiry&body=Hello Abdul Jafar,%0D%0A%0D%0AI'm interested in discussing an industrial engineering project with you.%0D%0A%0D%0ABest regards,",
                    "_self",
                  )
                }
              >
                <Mail className="mr-2 h-4 w-4" />
                Send Email
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-slate-900 border-slate-900 hover:bg-slate-900 hover:text-white bg-transparent"
                onClick={openWhatsAppChat}
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp Chat
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-400">
            © 2024 Abdul Jafar. All rights reserved. Built with passion for
            industrial engineering excellence.
          </p>
        </div>
      </footer>
    </div>
  );
}
