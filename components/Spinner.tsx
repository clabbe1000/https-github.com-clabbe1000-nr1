
import React from 'react';
import { IconSparkles } from './Icons';

export const Spinner: React.FC = () => {
  const messages = [
    "AI:n värmer upp sina penslar...",
    "Blandar digitala färger...",
    "Justerar pixlarna perfekt...",
    "Rådgör med fotogudarna...",
    "Skapar ett mästerverk...",
  ];
  const [message, setMessage] = React.useState(messages[0]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setMessage(messages[Math.floor(Math.random() * messages.length)]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-4 bg-gray-800/50 p-8 rounded-xl">
      <div className="relative w-24 h-24">
        <IconSparkles className="w-24 h-24 text-indigo-400 animate-pulse" />
      </div>
      <p className="text-lg font-semibold text-gray-300 animate-pulse">{message}</p>
    </div>
  );
};
