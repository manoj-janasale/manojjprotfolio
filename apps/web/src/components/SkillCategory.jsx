import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const SkillCategory = ({ category }) => {
  const getProficiencyWidth = (level) => {
    const levels = {
      expert: '95%',
      advanced: '85%',
      intermediate: '70%',
      beginner: '50%',
    };
    return levels[level] || '50%';
  };

  const getProficiencyColor = (level) => {
    const colors = {
      expert: 'bg-primary',
      advanced: 'bg-primary/80',
      intermediate: 'bg-primary/60',
      beginner: 'bg-primary/40',
    };
    return colors[level] || 'bg-primary/40';
  };

  return (
    <Card className="hover:shadow-md transition-all duration-300">
      <CardHeader>
        <CardTitle className="text-xl">{category.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {category.skills.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">{skill.name}</span>
                <span className="text-xs text-muted-foreground capitalize">
                  {skill.level}
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${getProficiencyColor(
                    skill.level
                  )}`}
                  style={{ width: getProficiencyWidth(skill.level) }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default SkillCategory;