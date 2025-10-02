import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-background border-t mt-12">
      <div className="container mx-auto flex items-center justify-between p-4 text-sm text-muted-foreground">
        <p>&copy; 2024 QuipVid. All rights reserved.</p>
        <div className="flex space-x-4">
          <a href="/about" className="hover:text-foreground">About</a>
          <a href="/terms" className="hover:text-foreground">Terms</a>
          <a href="/privacy" className="hover:text-foreground">Privacy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;