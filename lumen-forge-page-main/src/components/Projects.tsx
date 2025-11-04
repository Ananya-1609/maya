import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

const projects = [
  {
    id: 1,
    title: 'AI Dual-Screen Air Canvas',
    tagline: 'Draw in the air with computer vision',
    description: 'Innovative drawing tool with webcam-based gesture control, color tracking, AI sketch recognition, and multi-hand support.',
    longDescription: 'A cutting-edge application that transforms how we interact with digital canvases. Using advanced computer vision algorithms, this tool tracks hand movements and color-based markers to enable intuitive air drawing. Features include dual-screen interface with real-time webcam feed, intelligent gesture recognition for tool switching, AI-powered sketch identification, and support for multiple hands simultaneously.',
    tech: ['Python', 'OpenCV', 'Flask', 'MediaPipe', 'NumPy'],
    tags: ['Computer Vision', 'AI', 'Real-time'],
    github: 'https://github.com/Ananya-1609',
    features: [
      'Real-time hand tracking with MediaPipe',
      'Color-based pen detection and tracking',
      'Gesture-based control system',
      'AI sketch recognition and classification',
      'Multi-hand support for collaborative drawing',
      'Dual-screen interface for enhanced UX',
    ],
  },
  {
    id: 2,
    title: 'Farm-Basket E-Commerce',
    tagline: 'Connecting farmers directly to customers',
    description: 'Direct-to-customer marketplace with authentication, delivery management, purchase history, and agricultural information.',
    longDescription: 'A comprehensive e-commerce platform designed to eliminate middlemen and connect farmers directly with consumers. The platform includes secure user authentication, intelligent delivery assignment based on location, detailed purchase history tracking, and an educational module providing information about pesticides and fertilizers.',
    tech: ['React', 'Flask', 'MongoDB', 'JWT', 'Node.js'],
    tags: ['E-Commerce', 'Full-Stack', 'Agriculture'],
    github: 'https://github.com/Ananya-1609',
    features: [
      'Secure JWT-based authentication',
      'Real-time inventory management',
      'Smart delivery route optimization',
      'Purchase history and analytics',
      'Agricultural information database',
      'Farmer and customer dashboards',
    ],
  },
  {
    id: 3,
    title: 'Fraud Detection System',
    tagline: 'ML-powered transaction security',
    description: 'Machine learning pipeline with explainability features for detecting fraudulent transactions in real-time.',
    longDescription: 'An intelligent fraud detection system leveraging machine learning algorithms to identify suspicious transactions. The system includes a comprehensive ML pipeline with data preprocessing, feature engineering, model training with multiple algorithms, and explainable AI components that provide insights into detection decisions.',
    tech: ['Python', 'Scikit-learn', 'Flask', 'Pandas', 'XGBoost'],
    tags: ['Machine Learning', 'Security', 'FinTech'],
    github: 'https://github.com/Ananya-1609',
    features: [
      'Real-time transaction analysis',
      'Multiple ML model ensemble',
      'Explainable AI for transparency',
      'Anomaly detection algorithms',
      'Interactive dashboard for monitoring',
      'Automated alert system',
    ],
  },
  {
    id: 4,
    title: 'HealthSphere',
    tagline: 'Comprehensive health & wellness platform',
    description: 'Health website with AI symptom checker, calorie tracking, and personalized wellness recommendations.',
    longDescription: 'A holistic health and wellness platform that combines AI-powered symptom checking with comprehensive health tracking features. Users can log symptoms to receive preliminary assessments, track their calorie intake and nutrition, monitor fitness goals, and receive personalized wellness recommendations based on their health data.',
    tech: ['React', 'Flask', 'TensorFlow', 'SQLite', 'Chart.js'],
    tags: ['Healthcare', 'AI', 'Web App'],
    github: 'https://github.com/Ananya-1609',
    features: [
      'AI-powered symptom checker',
      'Calorie and nutrition tracking',
      'Fitness goal management',
      'Health metrics visualization',
      'Personalized recommendations',
      'Medical information database',
    ],
  },
  {
    id: 5,
    title: 'AI vs AI Cyberwarfare',
    tagline: 'Autonomous defensive AI system',
    description: 'Hackathon project: Autonomous AI-based cybersecurity defense system with threat detection and response.',
    longDescription: 'An innovative hackathon project exploring the intersection of AI and cybersecurity. This system features autonomous threat detection, real-time response mechanisms, and AI-driven defensive strategies. Built during a competitive hackathon, it demonstrates the potential of AI in modern cybersecurity infrastructure.',
    tech: ['Python', 'TensorFlow', 'Keras', 'Docker', 'Redis'],
    tags: ['AI', 'Cybersecurity', 'Hackathon'],
    github: 'https://github.com/Ananya-1609',
    features: [
      'Autonomous threat detection',
      'Real-time response system',
      'AI-driven defense strategies',
      'Network traffic analysis',
      'Automated vulnerability scanning',
      'Threat intelligence integration',
    ],
  },
  {
    id: 6,
    title: 'Air Canvas Desktop App',
    tagline: 'Professional drawing tool with voice commands',
    description: 'Desktop application with GUI, voice commands, MP4 export, and executable packaging capabilities.',
    longDescription: 'A professional-grade air canvas application for desktop environments. Features include an intuitive GUI built with Tkinter, voice command integration for hands-free operation, the ability to export drawings as MP4 videos, and packaging as a standalone executable for easy distribution.',
    tech: ['Python', 'OpenCV', 'Tkinter', 'PyInstaller', 'SpeechRecognition'],
    tags: ['Desktop App', 'Computer Vision', 'Voice Control'],
    github: 'https://github.com/Ananya-1609',
    features: [
      'Voice command integration',
      'MP4 video export',
      'Customizable drawing tools',
      'Recording and playback',
      'Standalone executable packaging',
      'Cross-platform support',
    ],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 gradient-text">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            Building innovative solutions that make an impact
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <Card className="glass p-6 h-full flex flex-col group cursor-pointer hover:shadow-2xl transition-all duration-300">
                <div className="mb-4">
                  <h3 className="text-xl font-heading font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-primary mb-3">{project.tagline}</p>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded bg-primary/10 text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="text-xs px-2 py-1 text-muted-foreground">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                <div className="mt-auto flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedProject(project)}
                    className="flex-1 border-primary/50 hover:bg-primary/20"
                  >
                    View Details
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    className="hover:bg-primary/20"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="glass max-w-3xl max-h-[80vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-heading gradient-text">
                  {selectedProject.title}
                </DialogTitle>
                <p className="text-primary">{selectedProject.tagline}</p>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                <div>
                  <h4 className="font-semibold mb-2">About</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedProject.longDescription}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex items-start gap-2"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="border-primary/50">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    asChild
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      View on GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
