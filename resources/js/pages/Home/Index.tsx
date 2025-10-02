import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuipCard from '@/components/QuipCard';

const Home = () => {
  const [quips, setQuips] = useState([]);

  useEffect(() => {
    fetch('https://quipvid.com/api/quips')
      .then(response => response.json())
      .then(data => setQuips(data));
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {quips.map((quip: any) => (
            <QuipCard key={quip.id} quip={quip} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;