import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const UploadPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow flex items-center justify-center">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle>Upload Quip</CardTitle>
            <CardDescription>Share your favorite short video clips with the world.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="Enter a title for your quip" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="video">Video File</Label>
                <Input id="video" type="file" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="script">Script</Label>
                <Textarea id="script" placeholder="Enter the script or a description" />
              </div>
              <Button type="submit" className="w-full">
                Upload
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default UploadPage;