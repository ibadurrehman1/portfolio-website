import { Card } from '@/components/ui/card';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Clock,
  CheckCircle
} from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'ibadurrehman4077@gmail.com',
      href: 'mailto:ibadurrehman4077@gmail.com',
      description: 'Best way to reach me'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+92 317 2116427',
      href: 'tel:+923172116427',
      description: 'Available during business hours'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Karachi, Pakistan',
      href: '#',
      description: 'Open to remote opportunities'
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/ibadurrehman1',
      description: 'Check out my open source projects',
      username: '@ibadurrehman1'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/ibad-ur-rehman-/',
      description: 'Connect with me professionally',
      username: 'Ibad ur Rehman'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-contact-title">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-contact-subtitle">
            Interested in collaborating on AI projects or discussing opportunities? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="text-contact-info-title">
                Let's Connect
              </h3>
              <p className="text-muted-foreground mb-8" data-testid="text-contact-intro">
                Whether you're looking for an AI engineer for your next project, want to discuss 
                potential collaborations, or just have questions about AI technologies, feel free to reach out.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              {contactInfo.map((contact, index) => (
                <Card key={index} className="p-6 hover-elevate" data-testid={`card-contact-info-${index}`}>
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <contact.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground" data-testid={`text-contact-label-${index}`}>
                        {contact.label}
                      </h4>
                      <a 
                        href={contact.href}
                        className="text-primary hover:underline"
                        data-testid={`link-contact-value-${index}`}
                      >
                        {contact.value}
                      </a>
                      <p className="text-sm text-muted-foreground mt-1" data-testid={`text-contact-description-${index}`}>
                        {contact.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-6" data-testid="text-social-title">
                Find me online
              </h4>
              <div className="space-y-4">
                {socialLinks.map((social, index) => (
                  <Card key={index} className="p-6 hover-elevate">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-4"
                      data-testid={`link-social-${index}`}
                    >
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <social.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{social.label}</h4>
                        <p className="text-sm text-muted-foreground">{social.username}</p>
                        <p className="text-xs text-muted-foreground mt-1">{social.description}</p>
                      </div>
                    </a>
                  </Card>
                ))}
              </div>
            </div>

            {/* Response Time Info */}
            <Card className="p-6 bg-primary/5 border-primary/20">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <h4 className="font-medium text-foreground" data-testid="text-response-time-title">
                    Quick Response
                  </h4>
                  <p className="text-sm text-muted-foreground" data-testid="text-response-time-description">
                    I typically respond to emails within 24 hours during business days.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Collaboration Opportunities */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="text-collaboration-title">
                Collaboration Opportunities
              </h3>
              <p className="text-muted-foreground mb-8" data-testid="text-collaboration-intro">
                I'm always interested in working on exciting AI projects and contributing to innovative solutions.
              </p>
            </div>

            {/* What I Can Help With */}
            <Card className="p-8">
              <h4 className="text-xl font-semibold text-foreground mb-6" data-testid="text-services-title">
                What I Can Help With
              </h4>
              <div className="space-y-4">
                {[
                  {
                    title: 'AI System Development',
                    description: 'Building LLM-powered applications, RAG systems, and agentic AI workflows'
                  },
                  {
                    title: 'Machine Learning Solutions',
                    description: 'Computer vision, NLP, and custom ML model development and deployment'
                  },
                  {
                    title: 'Cloud & Infrastructure',
                    description: 'AWS/Azure deployment, model optimization, and scalable AI pipelines'
                  },
                  {
                    title: 'Consulting & Strategy',
                    description: 'AI integration strategy, technology selection, and implementation planning'
                  }
                ].map((service, index) => (
                  <div 
                    key={index} 
                    className="flex items-start space-x-3 p-4 bg-muted/50 rounded-lg"
                    data-testid={`service-item-${index}`}
                  >
                    <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h5 className="font-medium text-foreground">{service.title}</h5>
                      <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Current Status */}
            <Card className="p-6 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800/30">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div>
                  <h4 className="font-medium text-foreground" data-testid="text-availability-title">
                    Currently Available
                  </h4>
                  <p className="text-sm text-muted-foreground" data-testid="text-availability-description">
                    Open to new opportunities and consulting projects. Let's discuss how we can work together.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}