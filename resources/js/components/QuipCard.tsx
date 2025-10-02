import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface QuipCardProps {
  quip: {
    id: string;
    url: string;
    name: string;
    title: string;
    image: string;
    user: string;
    views: string;
  };
}

const QuipCard: React.FC<QuipCardProps> = ({ quip }) => {
  return (
    <a href={`/watch/${quip.id}`}>
      <Card className="overflow-hidden">
        <CardHeader className="p-0">
          <img src={quip.image} alt={quip.name} className="w-full h-48 object-cover" />
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-lg font-bold line-clamp-2">{quip.name}</CardTitle>
        </CardContent>
        <CardFooter className="flex justify-between text-sm text-muted-foreground">
          <span>{quip.user}</span>
          <span>{quip.views} views</span>
        </CardFooter>
      </Card>
    </a>
  );
};

export default QuipCard;