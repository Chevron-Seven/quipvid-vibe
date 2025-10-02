import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Header = () => {
  return (
    <header className="bg-background border-b">
      <div className="container mx-auto flex items-center justify-between p-4">
        <div className="text-2xl font-bold">
          <a href="/">QuipVid</a>
        </div>
        <div className="flex-1 mx-8">
          <Input type="text" placeholder="Search for quips..." className="w-full" />
        </div>
        <nav className="flex items-center space-x-4">
          <Button variant="ghost" asChild>
            <a href="/upload">Upload</a>
          </Button>
          <Button asChild>
            <a href="/login">Login</a>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;