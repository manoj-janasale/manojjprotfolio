import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase } from 'lucide-react';

const ExperienceCard = ({ experience }) => {
  return (
    <div className="relative pl-8 pb-12 last:pb-0">
      <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-primary ring-4 ring-background" />
      <div className="absolute left-2 top-6 bottom-0 w-px bg-border" />
      
      <Card className="hover:shadow-md transition-all duration-300">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <CardTitle className="text-xl mb-1">{experience.title}</CardTitle>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Briefcase className="h-4 w-4" />
                <span className="font-medium">{experience.company}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{experience.duration}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 mb-4">
            {experience.responsibilities.map((responsibility, index) => (
              <li key={index} className="text-sm leading-relaxed flex gap-2">
                <span className="text-primary mt-1.5">•</span>
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExperienceCard;