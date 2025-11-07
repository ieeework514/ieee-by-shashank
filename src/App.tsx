import Hero from "@/components/ui/animated-shader-hero";
import EventsSection from "@/components/ui/events-section";
import WhatWeDo from "@/components/ui/what-we-do";
import LeaderboardSection from "@/components/ui/leaderboard-section";
import PastEventsTimeline from "@/components/ui/past-events-timeline";
import AnoAI from "@/components/ui/ano-ai";
import Navbar from "@/components/ui/navbar";


function App() {
  const handleAboutClick = () => {
    console.log('About IEEE_RGIPT clicked!');
    // Add your navigation logic here
  };

  const handleEventsClick = () => {
    console.log('Events clicked!');
    // Add your navigation logic here
  };

  return (
    <div className="w-full">
      {/* Global animated background (hidden behind solid hero) */}
      <AnoAI />
      <Navbar />
      <Hero
        headline={{
          line1: "IEEE",
          line2: "Student Branch"
        }}
        subtitle="Rajiv Gandhi Institute Of Petroleum Technology"
        buttons={{
          primary: {
            text: "About IEEE_RGIPT",
            onClick: handleAboutClick
          },
          secondary: {
            text: "Events",
            onClick: handleEventsClick
          }
        }}
      />
      {/* Upcoming Events section after hero */}
      <EventsSection />
      {/* What We Do section (same transparent background style as events) */}
      <WhatWeDo />
      {/* Leaderboard section below What We Do */}
      <LeaderboardSection />
      {/* Past Events timeline below leaderboard */}
      <PastEventsTimeline />
    </div>
  );
}

export default App;

