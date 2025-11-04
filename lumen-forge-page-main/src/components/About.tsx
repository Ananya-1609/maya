import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Award } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import profilePlaceholder from '@/assets/profile-placeholder.jpg';

const education = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'Anurag University',
    period: '2024 - 2027',
    cgpa: '8.28',
  },
  {
    degree: 'Diploma in Computer Science Engineering',
    institution: 'TRR College of Technology',
    period: 'Completed',
  },
];

const highlights = [
  'Full-Stack Development Expertise',
  'AI & Computer Vision Specialist',
  'Cybersecurity Enthusiast',
  'Active Hackathon Participant',
  'Open Source Contributor',
];

export default function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 gradient-text">
            About Me
          </h2>
          <p className="text-muted-foreground text-lg">
            Building the future, one line of code at a time
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="glass p-8 hover:shadow-2xl transition-all duration-300">
              <div className="relative mb-6 group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                <img
                  src={profilePlaceholder}
                  alt="Profile"
                  className="relative w-48 h-48 mx-auto rounded-2xl object-cover border-2 border-primary/30"
                />
              </div>

              <h3 className="text-2xl font-heading font-bold text-center mb-2">
                Suguri Sai Ananya
              </h3>
              <p className="text-primary text-center mb-6">
                AI Innovator & Full-Stack Developer
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <GraduationCap className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-semibold">Education</p>
                    {education.map((edu, idx) => (
                      <div key={idx} className="mt-2 text-sm text-muted-foreground">
                        <p className="font-medium text-foreground">{edu.degree}</p>
                        <p>{edu.institution}</p>
                        <p className="text-xs">
                          {edu.period}
                          {edu.cgpa && ` • CGPA: ${edu.cgpa}`}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Briefcase className="h-5 w-5 text-secondary mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-semibold">Experience</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Industrial Training
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Vindhya E-InfoTech Pvt. Ltd.
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Dec 2023 - Apr 2024
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Award className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-semibold">Achievements</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge variant="secondary" className="text-xs">
                        VISIONOVA 2K25
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        TechXcelerate 2025
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        HackWithHyderabad
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Biography & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Card className="glass p-8">
              <h3 className="text-2xl font-heading font-bold mb-4">
                Who I Am
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I'm Suguri Sai Ananya, a 3rd-year B.Tech Computer Science student at 
                  Anurag University with a CGPA of 8.28. I build AI-powered systems and 
                  full-stack applications — focusing on computer vision, web development, 
                  and cybersecurity.
                </p>
                <p>
                  I've interned at Vindhya E-InfoTech and contributed to multiple hackathon 
                  projects including VISIONOVA 2K25, TechXcelerate 2025, and HackWithHyderabad. 
                </p>
                <p>
                  I love turning experimental ideas into practical, deployable tools that 
                  make a real impact. Whether it's building intelligent systems with computer 
                  vision or crafting elegant web applications, I'm driven by the challenge of 
                  solving complex problems through code.
                </p>
              </div>
            </Card>

            <Card className="glass p-8">
              <h3 className="text-2xl font-heading font-bold mb-4">
                What Drives Me
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {highlights.map((highlight, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="font-medium">{highlight}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
