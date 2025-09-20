import { useState } from 'react';
import Navigation from '../Navigation';

export default function NavigationExample() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="h-screen">
      <Navigation 
        darkMode={darkMode} 
        toggleDarkMode={() => setDarkMode(!darkMode)} 
      />
      <div className="pt-16 p-8">
        <p className="text-muted-foreground">Navigation component with smooth scroll functionality</p>
      </div>
    </div>
  );
}