import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, Zap, Cloud, Award } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      description: 'Expert in LLMs, RAG systems, and deep learning with hands-on experience across 10+ client projects.'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Proven track record of reducing LLM inference costs by 50% and improving retrieval accuracy by 20%.'
    },
    {
      icon: Cloud,
      title: 'Cloud Deployment',
      description: 'Experienced in AWS, Azure, and modern deployment practices for scalable AI applications.'
    },
    {
      icon: Award,
      title: 'Certified Professional',
      description: 'Multiple certifications in Deep Learning, Machine Learning, and Data Analytics from leading platforms.'
    }
  ];

  const certifications = [
    'Deep Learning Specialization - DeepLearning.AI',
    'Google Data Analytics Professional Certificate',
    'IBM Machine Learning with Python',
    'Data Scientist with Python - DataCamp'
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-about-title">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-about-subtitle">
            AI Engineer with a passion for building intelligent systems that solve real-world problems
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground" data-testid="text-about-intro-title">
              Building the Future with AI
            </h3>
            <div className="space-y-4 text-muted-foreground">
              <p data-testid="text-about-intro-1">
                I'm an AI Engineer with a Bachelor's in Software Engineering and proven expertise in LLMs, 
                RAG systems, and real-time AI applications. Currently working at KodexoLabs, where I build 
                agentic AI systems and design scalable AI pipelines.
              </p>
              <p data-testid="text-about-intro-2">
                My experience spans from developing advanced RAG systems that improve accuracy by 20% to 
                optimizing inference costs by 50%. I've contributed to diverse projects including healthcare 
                data solutions, fashion AI assistants, and automated business platforms.
              </p>
              <p data-testid="text-about-intro-3">
                I'm passionate about leveraging cutting-edge AI technologies like GPT-4, Claude, and LLaMA 
                to create production-ready solutions that make a real impact.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <Card key={index} className="p-6 hover-elevate" data-testid={`card-highlight-${index}`}>
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <highlight.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground">{highlight.title}</h4>
                  <p className="text-sm text-muted-foreground">{highlight.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-lg p-8 border border-card-border">
          <h3 className="text-xl font-semibold text-foreground mb-6" data-testid="text-certifications-title">
            Certifications & Credentials
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center space-x-3" data-testid={`text-certification-${index}`}>
                <Award className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}