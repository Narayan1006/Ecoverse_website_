import React, { useState, useEffect, useMemo } from 'react';
import Header from 'components/ui/Header';
import SearchBar from './components/SearchBar';
import FilterSection from './components/FilterSection';
import CallToAction from './components/CallToAction';
import ChallengeGrid from './components/ChallengeGrid';
import LoadMoreButton from './components/LoadMoreButton';

const ChallengeHub = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    difficulty: 'all',
    points: 'all'
  });
  const [joinedChallenges, setJoinedChallenges] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [displayedChallenges, setDisplayedChallenges] = useState(8);

  // Mock challenge data
  const allChallenges = [
    {
      id: 1,
      title: "Beach Cleanup Marathon",
      description: "Join us for a comprehensive beach cleanup event to remove plastic waste and debris from our local coastlines.",
      category: "Clean-Up",
      difficulty: "Easy",
      points: 150,
      duration: "3 hours",
      participants: 247,
      deadline: "Dec 20",
      image: "https://images.pexels.com/photos/2547565/pexels-photo-2547565.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 2,
      title: "Urban Forest Initiative",
      description: "Plant native trees in urban areas to improve air quality and create green spaces for community wellness.",
      category: "Planting",
      difficulty: "Medium",
      points: 300,
      duration: "5 hours",
      participants: 189,
      deadline: "Dec 25",
      image: "https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 3,
      title: "Solar Panel Installation",
      description: "Learn to install residential solar panels and help families transition to renewable energy sources.",
      category: "Energy Saving",
      difficulty: "Hard",
      points: 500,
      duration: "8 hours",
      participants: 92,
      deadline: "Jan 5",
      image: "https://images.pexels.com/photos/9875414/pexels-photo-9875414.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 4,
      title: "Community Garden Project",
      description: "Create sustainable vegetable gardens in local neighborhoods to promote food security and community bonding.",
      category: "Planting",
      difficulty: "Easy",
      points: 200,
      duration: "4 hours",
      participants: 156,
      deadline: "Dec 30",
      image: "https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 5,
      title: "River Restoration Challenge",
      description: "Remove invasive species and restore natural habitats along riverbanks to protect local ecosystems.",
      category: "Clean-Up",
      difficulty: "Medium",
      points: 350,
      duration: "6 hours",
      participants: 134,
      deadline: "Jan 10",
      image: "https://images.pexels.com/photos/1906658/pexels-photo-1906658.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 6,
      title: "Energy Audit Workshop",
      description: "Conduct home energy audits to identify efficiency improvements and reduce household carbon footprints.",
      category: "Energy Saving",
      difficulty: "Easy",
      points: 100,
      duration: "2 hours",
      participants: 298,
      deadline: "Dec 28",
      image: "https://images.pexels.com/photos/8853502/pexels-photo-8853502.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 7,
      title: "Pollinator Garden Creation",
      description: "Design and plant gardens specifically to support local bee and butterfly populations for biodiversity.",
      category: "Planting",
      difficulty: "Medium",
      points: 250,
      duration: "4 hours",
      participants: 178,
      deadline: "Jan 15",
      image: "https://images.pexels.com/photos/1263986/pexels-photo-1263986.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 8,
      title: "Plastic-Free Campus Initiative",
      description: "Eliminate single-use plastics from educational institutions and implement sustainable alternatives.",
      category: "Clean-Up",
      difficulty: "Hard",
      points: 400,
      duration: "Ongoing",
      participants: 87,
      deadline: "Jan 20",
      image: "https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 9,
      title: "Wind Turbine Maintenance",
      description: "Learn proper maintenance techniques for wind turbines to ensure optimal renewable energy production.",
      category: "Energy Saving",
      difficulty: "Hard",
      points: 450,
      duration: "7 hours",
      participants: 65,
      deadline: "Jan 25",
      image: "https://images.pexels.com/photos/9800029/pexels-photo-9800029.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 10,
      title: "Wetland Conservation Project",
      description: "Protect and restore wetland ecosystems through invasive species removal and native plant restoration.",
      category: "Clean-Up",
      difficulty: "Medium",
      points: 320,
      duration: "5 hours",
      participants: 112,
      deadline: "Feb 1",
      image: "https://images.pexels.com/photos/1906794/pexels-photo-1906794.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 11,
      title: "Seed Bomb Workshop",
      description: "Create seed bombs filled with native wildflower seeds to guerrilla garden in urban vacant lots.",
      category: "Planting",
      difficulty: "Easy",
      points: 120,
      duration: "2 hours",
      participants: 234,
      deadline: "Feb 5",
      image: "https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 12,
      title: "Green Building Certification",
      description: "Learn sustainable building practices and help certify buildings for environmental efficiency standards.",
      category: "Energy Saving",
      difficulty: "Medium",
      points: 380,
      duration: "6 hours",
      participants: 98,
      deadline: "Feb 10",
      image: "https://images.pexels.com/photos/8853502/pexels-photo-8853502.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  // Filter challenges based on search term and filters
  const filteredChallenges = useMemo(() => {
    let filtered = allChallenges;

    // Search filter
    if (searchTerm) {
      filtered = filtered?.filter(challenge =>
        challenge?.title?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        challenge?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase())
      );
    }

    // Category filter
    if (filters?.category !== 'all') {
      filtered = filtered?.filter(challenge =>
        challenge?.category?.toLowerCase() === filters?.category?.toLowerCase()
      );
    }

    // Difficulty filter
    if (filters?.difficulty !== 'all') {
      filtered = filtered?.filter(challenge =>
        challenge?.difficulty?.toLowerCase() === filters?.difficulty?.toLowerCase()
      );
    }

    // Points filter
    if (filters?.points !== 'all') {
      filtered = filtered?.filter(challenge => {
        const points = challenge?.points;
        switch (filters?.points) {
          case '0-100': return points <= 100;
          case '101-300': return points > 100 && points <= 300;
          case '301-500': return points > 300 && points <= 500;
          case '500+': return points > 500;
          default: return true;
        }
      });
    }

    return filtered;
  }, [searchTerm, filters]);

  // Get displayed challenges based on pagination
  const displayedChallengesList = filteredChallenges?.slice(0, displayedChallenges);
  const hasMore = displayedChallenges < filteredChallenges?.length;

  const handleSearchChange = (term) => {
    setSearchTerm(term);
    setDisplayedChallenges(8); // Reset pagination when searching
  };

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'reset') {
      setFilters({
        category: 'all',
        difficulty: 'all',
        points: 'all'
      });
      setSearchTerm('');
    } else {
      setFilters(prev => ({
        ...prev,
        [filterType]: value
      }));
    }
    setDisplayedChallenges(8); // Reset pagination when filtering
  };

  const handleJoinChallenge = (challengeId) => {
    setJoinedChallenges(prev => [...prev, challengeId]);
    // Simulate updating Personal Impact Dashboard
    console.log(`Joined challenge ${challengeId} - updating Personal Impact Dashboard`);
  };

  const handleLoadMore = () => {
    setLoadingMore(true);
    // Simulate loading delay
    setTimeout(() => {
      setDisplayedChallenges(prev => prev + 8);
      setLoadingMore(false);
    }, 1000);
  };

  useEffect(() => {
    // Simulate initial loading
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Challenge Hub
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Find and Join Your Next Eco-Mission
            </p>
            
            <SearchBar 
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
            />
          </div>

          {/* Filter Section */}
          <div className="mb-8">
            <FilterSection
              filters={filters}
              onFilterChange={handleFilterChange}
              resultCount={filteredChallenges?.length}
            />
          </div>

          {/* Call to Action */}
          <div className="mb-8">
            <CallToAction />
          </div>

          {/* Challenge Grid */}
          <div className="mb-8">
            <ChallengeGrid
              challenges={displayedChallengesList}
              joinedChallenges={joinedChallenges}
              onJoinChallenge={handleJoinChallenge}
              loading={loading}
            />
          </div>

          {/* Load More Button */}
          <LoadMoreButton
            onLoadMore={handleLoadMore}
            hasMore={hasMore}
            loading={loadingMore}
          />
        </div>
      </main>
    </div>
  );
};

export default ChallengeHub;