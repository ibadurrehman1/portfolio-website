import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Briefcase, User, Filter } from 'lucide-react';

interface Project {
  title: string;
  category: 'client' | 'personal';
  description: string;
  technologies: string[];
  features: string[];
  impact?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'client' | 'personal'>('all');

  const projects: Project[] = [
    // Client & Freelance Projects
    {
      title: 'FairnessFactor',
      category: 'client',
      description: 'Fair hiring & recruitment AI platform that eliminates bias in the recruitment process.',
      technologies: ['Python', 'FastAPI', 'LangChain', 'PostgreSQL', 'React'],
      features: [
        'Bias-free candidate evaluation using AI',
        'Automated resume screening and ranking',
        'Real-time interview assistance',
        'Comprehensive analytics dashboard'
      ],
      impact: 'Reduced hiring bias by 40% and improved candidate matching accuracy',
      liveUrl: 'https://fairnessfactor.com/'
    },
    {
      title: 'SmartMedHx',
      category: 'client',
      description: 'AI-driven healthcare data solution for automated medical record processing.',
      technologies: ['Python', 'NLP', 'OCR', 'MongoDB', 'Docker'],
      features: [
        'Automated medical document extraction',
        'Intelligent data structuring',
        'HIPAA-compliant processing',
        'Integration with existing EMR systems'
      ],
      impact: 'Reduced manual data entry time by 70%',
      liveUrl: 'https://smartmedhx.ai/'
    },
    {
      title: 'GroomX',
      category: 'client',
      description: 'Automated pet grooming & scheduling platform with AI-powered recommendations.',
      technologies: ['React', 'Node.js', 'AI/ML', 'Stripe', 'AWS'],
      features: [
        'Smart scheduling optimization',
        'Pet breed-specific grooming recommendations',
        'Automated appointment management',
        'Customer notification system'
      ],
      impact: 'Increased booking efficiency by 60%',
      liveUrl: 'https://petxusa.com/groomx/'
    },
    {
      title: 'Fanbai AI',
      category: 'client',
      description: 'AI fashion assistant for e-commerce with personalized styling recommendations.',
      technologies: ['Computer Vision', 'Recommendation Systems', 'React', 'Python'],
      features: [
        'Visual similarity search',
        'Personalized style recommendations',
        'Outfit coordination suggestions',
        'Trend analysis and predictions'
      ],
      impact: 'Improved customer engagement by 45%',
      liveUrl: 'https://fanbai.ai/'
    },
    {
      title: 'Bsquared AI - Maia',
      category: 'client',
      description: 'AI-powered business assistant built on Upwork for automated business operations.',
      technologies: ['LLMs', 'Business Intelligence', 'API Integration', 'Cloud Services'],
      features: [
        'Automated report generation',
        'Business process optimization',
        'Real-time data analysis',
        'Multi-platform integration'
      ],
      impact: 'Reduced operational overhead by 35%',
      liveUrl: 'https://bsquared.ai/product/maia'
    },
    // Personal Projects
    {
      title: 'Workout Buddy',
      category: 'personal',
      description: 'AI workout trainer generating personalized plans & real-time posture guidance.',
      technologies: ['Computer Vision', 'MediaPipe', 'TensorFlow', 'React Native'],
      features: [
        'Real-time posture correction',
        'Personalized workout plans',
        'Progress tracking and analytics',
        'Voice-guided instructions'
      ],
      githubUrl: 'https://github.com/ibadurrehman1/workout-buddy'
    },
    {
      title: 'Transcript QA Chatbot',
      category: 'personal',
      description: 'NLP bot for retrieving info from medical transcripts with advanced question answering.',
      technologies: ['NLP', 'Transformers', 'Python', 'FastAPI'],
      features: [
        'Medical transcript analysis',
        'Intelligent question answering',
        'Context-aware responses',
        'Medical terminology understanding'
      ],
      githubUrl: 'https://github.com/ibadurrehman1/transcript_qa_chatbot'
    },
    {
      title: 'CodexChat',
      category: 'personal',
      description: 'Streamlit chatbot built on Meta Code-LLaMA for developer assistance.',
      technologies: ['LLaMA', 'Streamlit', 'Python', 'Code Generation'],
      features: [
        'Code generation and explanation',
        'Programming language support',
        'Debug assistance',
        'Interactive code suggestions'
      ],
      githubUrl: 'https://github.com/ibadurrehman1/CodexChat'
    },
    {
      title: 'E-commerce Chatbot',
      category: 'personal',
      description: 'Customer support bot with real-time order tracking and intelligent responses.',
      technologies: ['NLP', 'API Integration', 'Python', 'Customer Service'],
      features: [
        'Real-time order tracking',
        'Product recommendations',
        'Customer query resolution',
        'Multi-channel support'
      ],
      githubUrl: 'https://github.com/ibadurrehman1/Ecommerce_Chatbot'
    },
    {
      title: 'Text Classification System',
      category: 'personal',
      description: 'Advanced sentiment analysis and emotion prediction web application.',
      technologies: ['Machine Learning', 'NLP', 'Flask', 'Scikit-learn'],
      features: [
        'Sentiment analysis',
        'Emotion detection',
        'Multi-class classification',
        'Real-time text processing'
      ],
      githubUrl: 'https://github.com/ibadurrehman1/Text-Classification-Sentiment-Analysis-and-Emotion-Prediction-Web-Application'
    },
    {
      title: 'BlurifyIK',
      category: 'personal',
      description: 'Real-time facial blurring in live video streams for privacy protection.',
      technologies: ['OpenCV', 'Computer Vision', 'Python', 'Real-time Processing'],
      features: [
        'Real-time face detection',
        'Automatic facial blurring',
        'Live video processing',
        'Privacy protection'
      ],
      githubUrl: 'https://github.com/ibadurrehman1/BlurifyIK'
    },
    {
      title: 'Apple Stock Price Prediction',
      category: 'personal',
      description: 'LSTM-based model for time-series forecasting of Apple stock prices.',
      technologies: ['LSTM', 'TensorFlow', 'Time Series', 'Financial Analysis'],
      features: [
        'Stock price prediction',
        'Technical indicator analysis',
        'Time-series modeling',
        'Market trend visualization'
      ],
      githubUrl: 'https://github.com/ibadurrehman1/Apple-Stock-Price-Prediction'
    },
    {
      title: 'Handwritten Digit Recognition',
      category: 'personal',
      description: 'MNIST digit recognition system achieving 99.1% test accuracy.',
      technologies: ['Deep Learning', 'CNN', 'TensorFlow', 'Image Processing'],
      features: [
        'High-accuracy digit recognition',
        'Convolutional neural networks',
        'Real-time prediction',
        'Interactive web interface'
      ],
      impact: 'Achieved 99.1% test accuracy',
      githubUrl: 'https://github.com/ibadurrehman1/Hand_written_Digit_recognition'
    },
    {
      title: 'Cat vs Dog Classifier',
      category: 'personal',
      description: 'CNN-based image classifier achieving 81% accuracy for pet classification.',
      technologies: ['CNN', 'Image Classification', 'TensorFlow', 'Computer Vision'],
      features: [
        'Binary image classification',
        'Deep convolutional networks',
        'Data augmentation techniques',
        'Model optimization'
      ],
      impact: 'Achieved 81% accuracy',
      githubUrl: 'https://github.com/ibadurrehman1/Cat_and_dog'
    },
    {
      title: 'Fab-Five Classifier',
      category: 'personal',
      description: 'Cricket player identification system for Virat, Smith, Williamson, Babar, and Root.',
      technologies: ['Image Classification', 'CNN', 'Sports Analytics', 'Python'],
      features: [
        'Multi-class player recognition',
        'Sports image analysis',
        'Face recognition techniques',
        'Cricket analytics'
      ],
      githubUrl: 'https://github.com/ibadurrehman1/Fab-Five-Classifier'
    }
  ];

  const filteredProjects = projects.filter(project => 
    filter === 'all' || project.category === filter
  );

  const filterButtons = [
    { key: 'all', label: 'All Projects', icon: Filter },
    { key: 'client', label: 'Client Work', icon: Briefcase },
    { key: 'personal', label: 'Personal', icon: User }
  ];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-projects-title">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-projects-subtitle">
            A showcase of AI solutions I've built for clients and personal exploration
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filterButtons.map((button) => (
            <Button
              key={button.key}
              variant={filter === button.key ? 'default' : 'outline'}
              onClick={() => setFilter(button.key as typeof filter)}
              className="flex items-center space-x-2"
              data-testid={`button-filter-${button.key}`}
            >
              <button.icon className="h-4 w-4" />
              <span>{button.label}</span>
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card 
              key={`${project.title}-${index}`} 
              className="p-6 hover-elevate h-full flex flex-col"
              data-testid={`card-project-${index}`}
            >
              <div className="flex-1 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-foreground" data-testid={`text-project-title-${index}`}>
                      {project.title}
                    </h3>
                    <Badge 
                      variant={project.category === 'client' ? 'default' : 'secondary'}
                      className="text-xs"
                      data-testid={`badge-project-category-${index}`}
                    >
                      {project.category === 'client' ? 'Client' : 'Personal'}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground" data-testid={`text-project-description-${index}`}>
                    {project.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium text-foreground">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, featureIndex) => (
                      <li 
                        key={featureIndex} 
                        className="flex items-start space-x-2 text-sm text-muted-foreground"
                        data-testid={`text-project-feature-${index}-${featureIndex}`}
                      >
                        <span className="text-primary mt-1">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.impact && (
                  <div className="p-3 bg-primary/10 rounded-md border border-primary/20">
                    <p className="text-sm font-medium text-primary" data-testid={`text-project-impact-${index}`}>
                      Impact: {project.impact}
                    </p>
                  </div>
                )}

                <div className="space-y-3">
                  <h4 className="font-medium text-foreground">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        variant="outline" 
                        className="text-xs"
                        data-testid={`badge-project-tech-${index}-${techIndex}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2 mt-6 pt-4 border-t border-border">
                {project.githubUrl && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 flex items-center space-x-2"
                    onClick={() => window.open(project.githubUrl, '_blank')}
                    data-testid={`button-project-github-${index}`}
                  >
                    <Github className="h-4 w-4" />
                    <span>Code</span>
                  </Button>
                )}
                {project.liveUrl && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 flex items-center space-x-2"
                    onClick={() => window.open(project.liveUrl, '_blank')}
                    data-testid={`button-project-live-${index}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live</span>
                  </Button>
                )}
                {!project.githubUrl && !project.liveUrl && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    disabled
                    data-testid={`button-project-private-${index}`}
                  >
                    Private Project
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}