import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Cloud, 
  Code, 
  Database, 
  Wrench, 
  Award,
  ChevronRight,
  Cpu
} from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  skills: Array<{
    name: string;
    level: 'Expert' | 'Advanced' | 'Proficient';
    description?: string;
  }>;
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: 'AI & Machine Learning',
      icon: Brain,
      skills: [
        { name: 'LLMs (GPT-4, Claude, LLaMA)', level: 'Expert', description: 'Advanced prompt engineering and fine-tuning' },
        { name: 'RAG Systems', level: 'Expert', description: '20% accuracy improvement achieved' },
        { name: 'LangChain/LangGraph', level: 'Advanced', description: 'Multi-step workflow design' },
        { name: 'Deep Learning', level: 'Advanced', description: 'CNN, RNN, LSTM, Transformers' },
        { name: 'Computer Vision', level: 'Advanced', description: 'OpenCV, MediaPipe, Object Detection' },
        { name: 'NLP', level: 'Expert', description: 'Text processing and understanding' }
      ]
    },
    {
      title: 'Cloud Platforms',
      icon: Cloud,
      skills: [
        { name: 'AWS Services', level: 'Advanced', description: 'EC2, Lambda, S3, Bedrock, SageMaker' },
        { name: 'Azure AI Services', level: 'Advanced', description: 'Cognitive Services, ML Studio' },
        { name: 'Docker & Containerization', level: 'Advanced', description: 'Container orchestration' },
        { name: 'CI/CD Pipelines', level: 'Proficient', description: 'Automated deployment workflows' }
      ]
    },
    {
      title: 'Programming Languages',
      icon: Code,
      skills: [
        { name: 'Python', level: 'Expert', description: 'Primary language for AI/ML development' },
        { name: 'JavaScript/TypeScript', level: 'Advanced', description: 'Full-stack web development' },
        { name: 'SQL', level: 'Advanced', description: 'Database design and optimization' },
        { name: 'FastAPI', level: 'Expert', description: 'High-performance API development' }
      ]
    },
    {
      title: 'Databases & Storage',
      icon: Database,
      skills: [
        { name: 'PostgreSQL', level: 'Advanced', description: 'Relational database management' },
        { name: 'MongoDB', level: 'Advanced', description: 'NoSQL document databases' },
        { name: 'Neo4j', level: 'Proficient', description: 'Graph database for RAG systems' },
        { name: 'Redis', level: 'Proficient', description: 'Caching and session management' }
      ]
    },
    {
      title: 'Development Tools',
      icon: Wrench,
      skills: [
        { name: 'Git & GitHub', level: 'Advanced', description: 'Version control and collaboration' },
        { name: 'Power BI', level: 'Proficient', description: 'Data visualization and dashboards' },
        { name: 'Jupyter Notebooks', level: 'Expert', description: 'Data science and prototyping' },
        { name: 'MLOps', level: 'Proficient', description: 'Model deployment and monitoring' }
      ]
    },
    {
      title: 'Specialized Technologies',
      icon: Cpu,
      skills: [
        { name: 'TTS/STT Systems', level: 'Advanced', description: 'Speech recognition and synthesis' },
        { name: 'OCR & Document AI', level: 'Advanced', description: '70% accuracy improvement achieved' },
        { name: 'Twilio IVR', level: 'Proficient', description: 'Interactive voice response systems' },
        { name: 'Runpod/Paperspace', level: 'Advanced', description: 'GPU compute for ML training' }
      ]
    }
  ];

  const getLevelVariant = (level: string) => {
    switch (level) {
      case 'Expert':
        return 'default';
      case 'Advanced':
        return 'secondary';
      case 'Proficient':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Expert':
        return 'bg-primary/10 border-primary/20';
      case 'Advanced':
        return 'bg-ring/10 border-ring/20';
      case 'Proficient':
        return 'bg-muted border-border';
      default:
        return 'bg-muted border-border';
    }
  };

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-skills-title">
            Technical Skills
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-skills-subtitle">
            Expertise across the full AI development stack, from research to production deployment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card 
              key={category.title} 
              className="p-6 hover-elevate"
              data-testid={`card-skill-category-${categoryIndex}`}
            >
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground" data-testid={`text-skill-category-title-${categoryIndex}`}>
                    {category.title}
                  </h3>
                </div>

                <div className="grid gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <Card 
                      key={skill.name} 
                      className={`p-4 ${getLevelColor(skill.level)} hover-elevate`}
                      data-testid={`skill-item-${categoryIndex}-${skillIndex}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-foreground" data-testid={`text-skill-name-${categoryIndex}-${skillIndex}`}>
                              {skill.name}
                            </h4>
                            <Badge 
                              variant={getLevelVariant(skill.level)}
                              className="text-xs"
                              data-testid={`badge-skill-level-${categoryIndex}-${skillIndex}`}
                            >
                              {skill.level}
                            </Badge>
                          </div>
                          {skill.description && (
                            <p className="text-sm text-muted-foreground" data-testid={`text-skill-description-${categoryIndex}-${skillIndex}`}>
                              {skill.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Certifications Summary */}
        <div className="mt-16">
          <Card className="p-8 bg-primary/5 border-primary/20">
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-foreground" data-testid="text-certifications-title">
                  Professional Certifications
                </h3>
                <p className="text-muted-foreground" data-testid="text-certifications-subtitle">
                  Certified expertise across multiple domains
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Deep Learning Specialization - DeepLearning.AI',
                'Google Data Analytics Professional Certificate',
                'IBM Machine Learning with Python',
                'Data Scientist with Python - DataCamp'
              ].map((cert, index) => (
                <div 
                  key={index} 
                  className="flex items-center space-x-3 p-3 bg-background/50 rounded-lg border border-border"
                  data-testid={`certification-item-${index}`}
                >
                  <ChevronRight className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-foreground">{cert}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}