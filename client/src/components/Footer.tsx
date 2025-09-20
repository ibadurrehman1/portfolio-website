import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/ibadurrehman1',
      label: 'GitHub'
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/ibad-ur-rehman-/',
      label: 'LinkedIn'
    },
    {
      icon: Mail,
      href: 'mailto:ibadurrehman4077@gmail.com',
      label: 'Email'
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary/5 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center space-y-8">
          {/* Logo/Name */}
          <div>
            <button 
              onClick={scrollToTop}
              className="text-2xl font-bold text-primary hover-elevate rounded-md px-3 py-2"
              data-testid="button-footer-logo"
            >
              Ibad ur Rehman
            </button>
            <p className="text-muted-foreground mt-2" data-testid="text-footer-tagline">
              AI Engineer & Machine Learning Specialist
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-muted-foreground hover:text-primary transition-colors hover-elevate rounded-md"
                aria-label={link.label}
                data-testid={`link-footer-${link.label.toLowerCase()}`}
              >
                <link.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-8 text-sm">
            {[
              { label: 'About', id: 'about' },
              { label: 'Experience', id: 'experience' },
              { label: 'Projects', id: 'projects' },
              { label: 'Skills', id: 'skills' },
              { label: 'Contact', id: 'contact' }
            ].map((link, index) => (
              <button
                key={index}
                onClick={() => {
                  const element = document.getElementById(link.id);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="text-muted-foreground hover:text-primary transition-colors hover-elevate rounded px-2 py-1"
                data-testid={`link-footer-${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-border pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground" data-testid="text-footer-copyright">
                © {currentYear} Ibad ur Rehman. All rights reserved.
              </p>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <span data-testid="text-footer-made-with">Made with</span>
                <Heart className="h-4 w-4 text-red-500" />
                <span data-testid="text-footer-tech-stack">and modern web technologies</span>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="text-xs text-muted-foreground space-y-2">
            <p data-testid="text-footer-availability">
              Currently available for AI engineering opportunities and consulting projects
            </p>
            <p data-testid="text-footer-location">
              Based in Karachi, Pakistan • Open to remote work worldwide
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}