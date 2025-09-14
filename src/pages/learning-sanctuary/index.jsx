import React, { useState } from 'react';
import { Play, BookOpen, Brain, Download } from 'lucide-react';
import VideoCard from './components/video/VideoCard';
import QuizCard from './components/interactive/QuizCard';
import GameCard from './components/interactive/GameCard';
import WorksheetCard from './components/content/WorksheetCard';
import VideoModal from './components/video/VideoModal';

const LearningSanctuary = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videos = [
    {
      id: "video-001",
      title: "Plastic Pollution: Our Ocean\'s Crisis",
      description: "Explore the devastating impact of plastic waste on marine ecosystems and learn actionable solutions to reduce pollution.",
      thumbnail: "https://img.youtube.com/vi/RS7IzU2VJIQ/maxresdefault.jpg",
      videoId: "RS7IzU2VJIQ",
      platform: "youtube",
      duration: "12:34",
      topic: "Marine Conservation"
    },
    {
      id: "video-002", 
      title: "Water Conservation: Every Drop Counts",
      description: "Discover practical strategies for water conservation in daily life and understand the global water crisis challenges.",
      thumbnail: "https://img.youtube.com/vi/yQJiTNAIQQM/maxresdefault.jpg",
      videoId: "yQJiTNAIQQM",
      platform: "youtube", 
      duration: "8:47",
      topic: "Water Management"
    },
    {
      id: "video-003",
      title: "Renewable Energy Revolution",
      description: "Learn about solar, wind, and other renewable energy sources transforming our planet's future sustainability.",
      thumbnail: "https://img.youtube.com/vi/1kUE0BZtTRc/maxresdefault.jpg",
      videoId: "1kUE0BZtTRc",
      platform: "youtube",
      duration: "15:22", 
      topic: "Clean Energy"
    }
  ];

  const quizzes = [
    {
      id: "quiz-001",
      title: "Climate Change Knowledge Quiz",
      description: "Test your understanding of climate science, causes, and solutions in this comprehensive quiz.",
      questions: 15,
      difficulty: "Intermediate",
      estimatedTime: "10 minutes",
      link: "https://www.nationalgeographic.org/activity/climate-change-quiz/"
    },
    {
      id: "quiz-002", 
      title: "Ocean Conservation Challenge",
      description: "Dive deep into ocean ecology and marine conservation with this interactive assessment.",
      questions: 12,
      difficulty: "Beginner",
      estimatedTime: "8 minutes",
      link: "https://www.noaa.gov/education/resource-collections/ocean-coasts"
    },
    {
      id: "quiz-003",
      title: "Sustainable Living Assessment", 
      description: "Evaluate your eco-friendly lifestyle choices and discover new ways to reduce your environmental footprint.",
      questions: 20,
      difficulty: "All Levels",
      estimatedTime: "12 minutes",
      link: "https://www.earthday.org/take-action-now/"
    }
  ];

  const games = [
    {
      id: "game-001",
      title: "Ecosystem Builder Simulation",
      description: "build and manage thriving ecosystems while learning about biodiversity and environmental balance.",
      platform: "EPA GameZone",
      ageGroup: "All Ages",
      skills: ["Ecology", "Systems Thinking"],
      link: "https://www3.epa.gov/gamezone/"
    },
    {
      id: "game-002",
      title: "Carbon Footprint Challenge",
      description: "Make daily choices and see their impact on your carbon footprint in this interactive lifestyle game.", 
      platform: "Climate Interactive",
      ageGroup: "Teen & Adult",
      skills: ["Decision Making", "Environmental Impact"],
      link: "https://www.climateinteractive.org/tools/c-roads/"
    },
    {
      id: "game-003",
      title: "Renewable Energy City Planner",
      description: "Design sustainable cities powered by renewable energy sources and manage resource allocation.",
      platform: "National Geographic Kids",
      ageGroup: "Youth & Teen", 
      skills: ["Urban Planning", "Resource Management"],
      link: "https://kids.nationalgeographic.com/games/"
    }
  ];

  const worksheets = [
    {
      id: "worksheet-001",
      title: "Home Energy Audit Worksheet",
      description: "Step-by-step guide to assess and improve your home\'s energy efficiency with practical tips and calculations.",
      type: "PDF Guide",
      pages: 8,
      skillLevel: "Beginner",
      downloadSize: "2.3 MB"
    },
    {
      id: "worksheet-002",
      title: "Biodiversity Field Study Kit",
      description: "Complete field guide for documenting local wildlife and plant species with observation logs and identification charts.",
      type: "Activity Pack", 
      pages: 12,
      skillLevel: "Intermediate",
      downloadSize: "4.1 MB"
    },
    {
      id: "worksheet-003",
      title: "Waste Reduction Action Planner",
      description: "Interactive planner to track and reduce household waste with weekly challenges and progress monitoring.",
      type: "Interactive Workbook",
      pages: 16,
      skillLevel: "All Levels", 
      downloadSize: "3.7 MB"
    },
    {
      id: "worksheet-004",
      title: "Water Cycle Investigation Lab",
      description: "Hands-on experiments and activities to explore the water cycle with materials list and safety guidelines.",
      type: "Lab Manual",
      pages: 10,
      skillLevel: "Intermediate",
      downloadSize: "2.8 MB"
    }
  ];

  const handleVideoPlay = (video) => {
    setSelectedVideo(video);
  };

  const handleVideoClose = () => {
    setSelectedVideo(null);
  };

  const handleDownload = (worksheet) => {
    // Simulate download functionality
    console.log(`Downloading: ${worksheet?.title}`);
    // In a real app, this would trigger an actual file download
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-heading">
              Learning Sanctuary
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-body">
              Explore, Learn, and Grow Your Eco-Knowledge
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover your path to environmental literacy through our comprehensive collection of 
              educational resources, interactive experiences, and hands-on activities.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Videos Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Play className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-3xl font-semibold text-foreground font-heading">Educational Videos</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos?.map((video) => (
              <VideoCard
                key={video?.id}
                video={video}
                onPlay={handleVideoPlay}
              />
            ))}
          </div>
        </section>

        {/* Quizzes Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Brain className="h-6 w-6 text-accent" />
            </div>
            <h2 className="text-3xl font-semibold text-foreground font-heading">Interactive Quizzes</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes?.map((quiz) => (
              <QuizCard key={quiz?.id} quiz={quiz} />
            ))}
          </div>
        </section>

        {/* Games Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-secondary/10 rounded-lg">
              <BookOpen className="h-6 w-6 text-secondary" />
            </div>
            <h2 className="text-3xl font-semibold text-foreground font-heading">Educational Games</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games?.map((game) => (
              <GameCard key={game?.id} game={game} />
            ))}
          </div>
        </section>

        {/* Worksheets Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-success/10 rounded-lg">
              <Download className="h-6 w-6 text-success" />
            </div>
            <h2 className="text-3xl font-semibold text-foreground font-heading">Downloadable Worksheets</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {worksheets?.map((worksheet) => (
              <WorksheetCard
                key={worksheet?.id}
                worksheet={worksheet}
                onDownload={handleDownload}
              />
            ))}
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-semibold text-foreground mb-4 font-heading">
            Ready to Begin Your Environmental Learning Journey?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of learners who are making a difference through education. 
            Start with any resource that interests you and build your eco-knowledge step by step.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Self-paced learning</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>Expert-curated content</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span>Practical applications</span>
            </div>
          </div>
        </section>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <VideoModal
          video={selectedVideo}
          onClose={handleVideoClose}
        />
      )}
    </div>
  );
};

export default LearningSanctuary;