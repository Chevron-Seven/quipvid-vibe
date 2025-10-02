import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VideoPlayer from '@/components/VideoPlayer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface WatchPageProps {
  quip: {
    video: string;
    title: string;
    name: string;
    script: string;
    user: string;
  };
}

const WatchPage: React.FC<WatchPageProps> = ({ quip }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <VideoPlayer src={quip.video} />
            <Card className="mt-4">
              <CardHeader>
                <CardTitle>{quip.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{quip.script}</p>
                <p className="mt-4 text-sm">
                  Uploaded by: <span className="font-semibold">{quip.user}</span>
                </p>
              </CardContent>
            </Card>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Related Quips</h3>
            {/* Placeholder for related quips */}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default WatchPage;