import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Brain, Wrench } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Code,
    color: 'from-primary to-blue-500',
    skills: [
      { name: 'React.js', level: 90, description: 'Building modern SPAs' },
      { name: 'HTML5 & CSS3', level: 95, description: 'Semantic markup & styling' },
      { name: 'Tailwind CSS', level: 85, description: 'Utility-first styling' },
      { name: 'JavaScript', level: 88, description: 'ES6+ & async programming' },
      { name: 'Bootstrap', level: 80, description: 'Responsive design' },
    ],
  },
  {
    title: 'Backend & Database',
    icon: Database,
    color: 'from-secondary to-purple-500',
    skills: [
      { name: 'Flask', level: 85, description: 'Python web framework' },
      { name: 'Node.js', level: 75, description: 'Server-side JavaScript' },
      { name: 'MongoDB', level: 80, description: 'NoSQL database' },
      { name: 'MySQL', level: 82, description: 'Relational database' },
      { name: 'PostgreSQL', level: 78, description: 'Advanced SQL' },
    ],
  },
  {
    title: 'AI & Computer Vision',
    icon: Brain,
    color: 'from-accent to-green-500',
    skills: [
      { name: 'OpenCV', level: 85, description: 'Image processing & CV' },
      { name: 'Scikit-learn', level: 80, description: 'Machine learning models' },
      { name: 'Model Training', level: 75, description: 'ML pipeline development' },
      { name: 'Python', level: 90, description: 'Core programming' },
    ],
  },
  {
    title: 'Tools & Others',
    icon: Wrench,
    color: 'from-orange-500 to-red-500',
    skills: [
      { name: 'Git & GitHub', level: 88, description: 'Version control' },
      { name: 'VS Code', level: 92, description: 'Primary IDE' },
      { name: 'Jupyter Notebook', level: 85, description: 'Data analysis' },
      { name: 'Cryptography', level: 70, description: 'Data encryption' },
      { name: 'Steganography', level: 65, description: 'Information hiding' },
    ],
  },
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 gradient-text">
            Skills & Expertise
          </h2>
          <p className="text-muted-foreground text-lg">
            Technologies I work with to bring ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIdx) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.title;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIdx * 0.1 }}
                onMouseEnter={() => setSelectedCategory(category.title)}
                onMouseLeave={() => setSelectedCategory(null)}
              >
                <Card
                  className={`glass p-8 h-full transition-all duration-300 ${
                    isSelected ? 'scale-105 shadow-2xl' : ''
                  }`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-heading font-bold">
                        {category.title}
                      </h3>
                      <Badge variant="secondary" className="mt-1">
                        {category.skills.length} Skills
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {category.skills.map((skill, skillIdx) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: skillIdx * 0.05 }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-1">
                          {skill.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Programming Languages Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <Card className="glass p-8">
            <h3 className="text-xl font-heading font-bold mb-6 text-center">
              Programming Languages
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {['Python', 'JavaScript', 'Java', 'C++', 'SQL', 'HTML/CSS'].map(
                (lang, idx) => (
                  <motion.div
                    key={lang}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <Badge
                      variant="outline"
                      className="text-base px-6 py-2 border-primary/50 hover:bg-primary/20 hover:border-primary transition-colors cursor-default"
                    >
                      {lang}
                    </Badge>
                  </motion.div>
                )
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
