'use client';

import { useState, useEffect } from 'react';
import FuturisticBackground from '@/components/FuturisticBackground';
import AppButtons from '@/components/AppButtons';
import BackgroundImageManager from '@/components/BackgroundImageManager';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import { Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { appConfig } from '@/app/config';

const BACKGROUND_IMAGE_KEY = 'custom-background-image';


function AppContent() {
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [isThemeSwitcherOpen, setThemeSwitcherOpen] = useState(false);
  
  useEffect(() => {
    // Load custom background from localStorage on initial load
    const savedImage = localStorage.getItem(BACKGROUND_IMAGE_KEY);
    if (savedImage) {
      setBackgroundImage(savedImage);
    }

    const splashScreen = document.getElementById('splash-screen');
    const video = document.getElementById('splash-video-element') as HTMLVideoElement;

    if (splashScreen && video) {
      const handleVideoEnd = () => {
        splashScreen.classList.add('fade-out');
        const animationEndTimer = setTimeout(() => {
          splashScreen.style.display = 'none';
        }, 1000);
        return () => clearTimeout(animationEndTimer);
      };

      video.oncanplay = () => {
        video.play().catch(error => {
            console.log("Autoplay was prevented. Hiding splash screen.", error);
            handleVideoEnd();
        });
      };
      
      video.addEventListener('ended', handleVideoEnd);

      return () => {
        video.removeEventListener('ended', handleVideoEnd);
      };
    }
  }, []);

  const handleImageUpload = (dataUrl: string) => {
    setBackgroundImage(dataUrl);
    localStorage.setItem(BACKGROUND_IMAGE_KEY, dataUrl);
  };

  const handleImageRemove = () => {
    setBackgroundImage(null);
    localStorage.removeItem(BACKGROUND_IMAGE_KEY);
  };


  return (
    <>
      <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-4 text-center animate-fade-in-down">
        <FuturisticBackground backgroundImage={backgroundImage} />
        <div className="relative z-10 flex flex-col items-center justify-center">
          
            <header className="mb-12">
              <h1 className="font-headline text-8xl font-bold tracking-widest text-white text-glow md:text-9xl">
                {appConfig.appName}
              </h1>
              <p className="mt-2 font-headline text-xl font-semibold tracking-wider text-primary">
                {appConfig.appSlogan}
              </p>
              <p className="mt-4 max-w-lg font-body text-lg text-foreground/80">
                {appConfig.mainDescription}
              </p>
              <p className="mt-2 max-w-lg font-body text-sm text-foreground/60">
                {appConfig.disclaimer}
              </p>
            </header>

          <div className="mt-8">
            <AppButtons appConfig={appConfig} />
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <BackgroundImageManager 
              onImageUpload={handleImageUpload}
              onImageRemove={handleImageRemove}
              hasCustomImage={!!backgroundImage}
            />
            <Button
              variant="outline"
              className="h-12 text-md rounded-full bg-transparent backdrop-blur-sm border-primary/50 hover:bg-primary/20"
              onClick={() => setThemeSwitcherOpen(true)}
            >
              <Palette className="mr-2 h-5 w-5" />
              Cambiar Tema
            </Button>
          </div>
        </div>
      </main>
      <ThemeSwitcher open={isThemeSwitcherOpen} onOpenChange={setThemeSwitcherOpen} />
    </>
  );
}

export default function Home() {
  return (
      <AppContent />
  );
}
