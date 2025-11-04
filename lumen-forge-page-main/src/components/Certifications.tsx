import { motion } from 'framer-motion';
import { Award, Trophy, Code } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

const certifications = [
  {
    title: 'Google Cloud Certification',
    issuer: 'Google Cloud',
    category: 'Cloud Computing',
    icon: Award,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'MongoDB Database Certification',
    issuer: 'MongoDB University',
    category: 'Database',
    icon: Code,
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Cisco Networking Certification',
    issuer: 'Cisco',
    category: 'Networking',
    icon: Award,
    color: 'from-blue-600 to-indigo-600',
  },
];

const achievements = [
  {
    title: 'VISIONOVA 2K25',
    description: 'Computer Vision Hackathon Participant',
    icon: Trophy,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'TechXcelerate 2025',
    description: 'Technology Innovation Challenge',
    icon: Trophy,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'HackWithHyderabad',
    description: 'Regional Hackathon Participant',
    icon: Trophy,
    color: 'from-red-500 to-rose-500',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 gradient-text">
            Certifications & Achievements
          </h2>
          <p className="text-muted-foreground text-lg">
            Continuous learning and recognition
          </p>
        </motion.div>

        <div className="space-y-12">
          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-6 text-center">
              Professional Certifications
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {certifications.map((cert, idx) => {
                const Icon = cert.icon;
                return (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Card className="glass p-6 h-full hover:shadow-2xl transition-all duration-300">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center mb-4`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-heading font-bold mb-2">
                        {cert.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        {cert.issuer}
                      </p>
                      <Badge variant="secondary">{cert.category}</Badge>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-6 text-center">
              Hackathons & Competitions
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {achievements.map((achievement, idx) => {
                const Icon = achievement.icon;
                return (
                  <motion.div
                    key={achievement.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.05, rotate: 2 }}
                  >
                    <Card className="glass p-6 h-full hover:shadow-2xl transition-all duration-300">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-4 animate-float`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-heading font-bold mb-2">
                        {achievement.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {achievement.description}
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Note about adding certificates */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="glass p-6 max-w-2xl mx-auto">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-primary">Note:</span> Certificate verification
                links and additional certifications can be added through the content management system.
                Reach out for specific certification details.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
