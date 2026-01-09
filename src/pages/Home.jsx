import React, { useState } from 'react';
import { Download, Users, Gamepad2, Trophy, Monitor, Cpu, HardDrive, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

const Home = () => {
  const [downloading, setDownloading] = useState(false);

  // Mega.nz download link
  const downloadLink = "https://mega.nz/folder/YydAmLjC#BB46xByI6KnLzaXqFXYfiQ";

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      window.open(downloadLink, '_blank');
      setDownloading(false);
    }, 800);
  };

  const features = [
    {
      icon: <Users className="w-12 h-12" />,
      title: "Multiplayer Madness",
      description: "Battle with up to 8 players online or locally in chaotic mini-games and board game action"
    },
    {
      icon: <Gamepad2 className="w-12 h-12" />,
      title: "50+ Mini-Games",
      description: "From skill-based challenges to pure chaos, every round brings something new and exciting"
    },
    {
      icon: <Trophy className="w-12 h-12" />,
      title: "Competitive Fun",
      description: "Collect keys, sabotage opponents, and race to the chest to claim victory and bragging rights"
    }
  ];

  const systemReqs = {
    minimum: [
      { label: "OS", value: "Windows 7 or later" },
      { label: "Processor", value: "Intel Core i3 or equivalent" },
      { label: "Memory", value: "4 GB RAM" },
      { label: "Graphics", value: "NVIDIA GeForce GTX 660" },
      { label: "Storage", value: "2 GB available space" }
    ],
    recommended: [
      { label: "OS", value: "Windows 10" },
      { label: "Processor", value: "Intel Core i5 or equivalent" },
      { label: "Memory", value: "8 GB RAM" },
      { label: "Graphics", value: "NVIDIA GeForce GTX 1060" },
      { label: "Storage", value: "2 GB available space" }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-red-500 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        {/* Game Image Background */}
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://customer-assets.emergentagent.com/job_party-download/artifacts/uhdfdhxq_image.png" 
            alt="Pummel Party" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 py-20 text-center">
          {/* Logo/Title with 3D effect */}
          <div className="mb-8 transform hover:scale-105 transition-transform duration-300">
            <h1 className="text-8xl md:text-9xl font-black text-white mb-4 tracking-wider logo-3d">
              PUMMEL
            </h1>
            <h1 className="text-8xl md:text-9xl font-black text-white tracking-wider logo-3d">
              PARTY
            </h1>
          </div>

          <p className="text-2xl md:text-3xl text-cyan-300 mb-6 font-bold animate-fade-in">
            The Ultimate Party Board Game Experience
          </p>

          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Fight your friends, sabotage opponents, and compete in hilarious mini-games
            in this chaotic multiplayer party game!
          </p>

          {/* Main Download Button with 3D effect */}
          <Button
            onClick={handleDownload}
            disabled={downloading}
            className="download-button text-xl px-12 py-8 rounded-2xl font-bold transform hover:scale-110 transition-all duration-300 shadow-2xl"
          >
            <Download className="w-8 h-8 mr-3" />
            {downloading ? 'Starting Download...' : 'DOWNLOAD NOW'}
          </Button>

          <p className="text-gray-400 mt-6 text-sm">Free Download • Windows Compatible • 2GB Required</p>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-3 border-cyan-400 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-black text-center text-white mb-16 section-title">
            Why You'll Love It
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="feature-card bg-slate-800/50 backdrop-blur-sm border-2 border-cyan-500/30 p-8 text-center hover:border-cyan-400 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mb-6 icon-3d">
                  {React.cloneElement(feature.icon, { className: "w-12 h-12 text-white" })}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300 text-lg">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative py-24 bg-slate-800">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-black text-white mb-12 text-center section-title">
              What is Pummel Party?
            </h2>

            <Card className="bg-slate-900/80 backdrop-blur-sm border-2 border-pink-500/30 p-12">
              <p className="text-xl text-gray-200 leading-relaxed mb-6">
                <strong className="text-pink-400">Pummel Party</strong> is an online and local multiplayer party game. 
                Pummel friends or AI using a wide array of absurd items in the board mode and compete to 
                destroy friendships in the unique collection of minigames.
              </p>
              <p className="text-xl text-gray-200 leading-relaxed mb-6">
                Take turns moving around the board, sabotaging other players, and stealing their keys. 
                Compete in over <strong className="text-cyan-400">50 mini-games</strong> to collect 
                prizes and gain advantages over your opponents!
              </p>
              <p className="text-xl text-gray-200 leading-relaxed">
                Perfect for game nights with friends, family gatherings, or just causing chaos online. 
                With its <strong className="text-red-400">colorful low-poly graphics</strong> and 
                unpredictable gameplay, every match is a new adventure!
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* System Requirements */}
      <section className="relative py-24 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-black text-center text-white mb-16 section-title">
            System Requirements
          </h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Minimum */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-2 border-red-500/30 p-8">
              <h3 className="text-3xl font-bold text-red-400 mb-6 flex items-center gap-3">
                <Monitor className="w-8 h-8" />
                Minimum
              </h3>
              <div className="space-y-4">
                {systemReqs.minimum.map((req, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <div>
                      <span className="text-gray-400 font-semibold">{req.label}:</span>
                      <span className="text-white ml-2">{req.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recommended */}
            <Card className="bg-slate-800/50 backdrop-blur-sm border-2 border-cyan-500/30 p-8">
              <h3 className="text-3xl font-bold text-cyan-400 mb-6 flex items-center gap-3">
                <Cpu className="w-8 h-8" />
                Recommended
              </h3>
              <div className="space-y-4">
                {systemReqs.recommended.map((req, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                    <div>
                      <span className="text-gray-400 font-semibold">{req.label}:</span>
                      <span className="text-white ml-2">{req.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-24 bg-slate-900">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-black text-center text-white mb-16 section-title">
            Frequently Asked Questions
          </h2>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="bg-slate-800/50 backdrop-blur-sm border-2 border-pink-500/30 rounded-xl px-6">
                <AccordionTrigger className="text-xl font-bold text-white hover:text-pink-400">
                  Is this game free?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 text-lg">
                  Yes, it's totally free, have fun!
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-slate-800/50 backdrop-blur-sm border-2 border-cyan-500/30 rounded-xl px-6">
                <AccordionTrigger className="text-xl font-bold text-white hover:text-cyan-400">
                  How many players can join?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 text-lg">
                  Pummel Party supports up to 8 players in both online and local multiplayer modes. Perfect for epic game nights!
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-slate-800/50 backdrop-blur-sm border-2 border-red-500/30 rounded-xl px-6">
                <AccordionTrigger className="text-xl font-bold text-white hover:text-red-400">
                  Can I play solo?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 text-lg">
                  Yes! You can play against AI opponents in single-player mode, perfect for practice or when friends aren't available.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-slate-800/50 backdrop-blur-sm border-2 border-yellow-500/30 rounded-xl px-6">
                <AccordionTrigger className="text-xl font-bold text-white hover:text-yellow-400">
                  What platforms is it available on?
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 text-lg">
                  Currently available for Windows PC. Make sure your system meets the minimum requirements listed above.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-32 bg-gradient-to-br from-cyan-600 via-blue-600 to-pink-600 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center">
          <h2 className="text-6xl font-black text-white mb-8">
            Ready to Start Pummeling?
          </h2>
          <p className="text-2xl text-white/90 mb-12 max-w-2xl mx-auto">
            Download now and join thousands of players in the ultimate party game showdown!
          </p>

          <Button
            onClick={handleDownload}
            disabled={downloading}
            size="lg"
            className="final-cta-button text-2xl px-16 py-10 rounded-2xl font-black transform hover:scale-110 transition-all duration-300 shadow-2xl"
          >
            <Download className="w-10 h-10 mr-4" />
            {downloading ? 'STARTING...' : 'DOWNLOAD PUMMEL PARTY'}
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t-2 border-cyan-500/20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400 text-lg mb-4">
            © 2025 Pummel Party Download Site. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Pummel Party is developed by Rebuilt Games. This is an official download page.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
