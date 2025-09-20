import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar } from 'lucide-react';

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
  technologies: string[];
  companyUrl?: string;
}

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      title: 'AI Software Engineer',
      company: 'KodexoLabs',
      location: 'Karachi, PK',
      period: 'Dec 2024 – Present',
      description: 'Building agentic AI systems by integrating LLMs with external tools for real-time and reliable workflows.',
      achievements: [
        'Built agentic AI systems with LLM integration for real-time workflows',
        'Developed scalable backend services with FastAPI, Redis, MongoDB, and AWS SQS',
        'Reduced inference costs by ~50% through provider migration and prompt optimization',
        'Designed multi-step workflows with LangChain/LangGraph tracked via LangSmith',
        'Integrated long-context memory (Mem0) for personalized conversations',
        'Added SSE-based response streaming for improved conversational UX'
      ],
      technologies: ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'Redis', 'MongoDB', 'AWS SQS', 'LangSmith', 'Mem0'],
      companyUrl: 'https://kodexolab.com/'
    },
    {
      title: 'Machine Learning Engineer',
      company: 'Bleed AI',
      location: 'Hybrid',
      period: 'Sep 2023 – Dec 2024',
      description: 'Developed advanced RAG systems and deployed models on AWS and Azure for diverse AI applications.',
      achievements: [
        'Developed RAG systems with advanced retrieval → 20% higher accuracy',
        'Deployed models on AWS (EC2, Sagemaker, ECS, ECR, Lambda, Bedrock, S3) and Azure',
        'Delivered 10+ projects covering real-time image segmentation, TTS/STT, and IVR AI assistants',
        'Worked with GPT-4, Claude, LLaMA2/3, Mistral for custom chatbot development',
        'Used Runpod, Paperspace, and Lambdalab for efficient ML compute'
      ],
      technologies: ['Python', 'AWS', 'Azure', 'GPT-4', 'Claude', 'LLaMA', 'Mistral', 'RAG', 'TTS/STT', 'Computer Vision'],
      companyUrl: 'https://bleedai.com/'
    },
    {
      title: 'AI Research & Development Intern',
      company: 'Appedology Pvt. Ltd.',
      location: 'Karachi, PK',
      period: 'May 2023 – Aug 2023',
      description: 'Researched open-source LLMs and built custom AI solutions for business automation.',
      achievements: [
        'Researched open-source LLMs for AI integration',
        'Built custom OCR model → 70% better extraction from difficult documents',
        'Implemented BabyAGI for automated social media post generation',
        'Optimized chatbot ingestion pipeline → reduced runtime from 35 min → 10 min'
      ],
      technologies: ['Python', 'OCR', 'OpenCV', 'LLMs', 'BabyAGI', 'NLP', 'Data Processing'],
      companyUrl: 'https://appedology.pk/'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-experience-title">
            Work Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-experience-subtitle">
            Building innovative AI solutions across different industries and scales
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-border"></div>
          
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              data-testid={`card-experience-${index}`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10"></div>
              
              {/* Content */}
              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8 pl-12 md:pl-0' : 'md:pl-8 pl-12 md:pr-0'}`}>
                <Card className="p-6 hover-elevate">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold text-foreground" data-testid={`text-experience-title-${index}`}>
                        {exp.title}
                      </h3>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div className="flex items-center space-x-3">
                          <h4 className="text-lg font-medium text-primary" data-testid={`text-experience-company-${index}`}>
                            {exp.company}
                          </h4>
                          {exp.companyUrl && (
                            <a 
                              href={exp.companyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-ring hover:text-ring/80 hover:underline"
                              data-testid={`link-experience-company-${index}`}
                            >
                              Visit Website →
                            </a>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span data-testid={`text-experience-location-${index}`}>{exp.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span data-testid={`text-experience-period-${index}`}>{exp.period}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground" data-testid={`text-experience-description-${index}`}>
                      {exp.description}
                    </p>
                    
                    <div className="space-y-3">
                      <h5 className="font-medium text-foreground">Key Achievements:</h5>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li 
                            key={achIndex} 
                            className="flex items-start space-x-2 text-sm text-muted-foreground"
                            data-testid={`text-experience-achievement-${index}-${achIndex}`}
                          >
                            <span className="text-primary mt-1">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="space-y-3">
                      <h5 className="font-medium text-foreground">Technologies:</h5>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <Badge 
                            key={techIndex} 
                            variant="secondary" 
                            className="text-xs"
                            data-testid={`badge-experience-tech-${index}-${techIndex}`}
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}