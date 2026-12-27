import React from 'react';
import { Cpu, FlaskConical, Landmark, Trophy, Globe } from 'lucide-react';

export function CategoryIcon({ category, className = 'w-5 h-5' }) {
  switch (category) {
    case 'Technology':
      return <Cpu className={className} />;
    case 'Science':
      return <FlaskConical className={className} />;
    case 'History':
      return <Landmark className={className} />;
    case 'Sports':
      return <Trophy className={className} />;
    case 'General Knowledge':
    default:
      return <Globe className={className} />;
  }
}
