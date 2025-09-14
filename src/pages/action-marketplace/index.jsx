import React, { useState } from 'react';
import { Coins, Gift, Filter, Leaf, Sparkles, Star, Award, Package, Badge } from 'lucide-react';
import RewardCard from './components/RewardCard';
import RedemptionModal from './components/RedemptionModal';
import CategoryFilter from './components/CategoryFilter';

const ActionMarketplace = () => {
  const [userPoints, setUserPoints] = useState(2450);
  const [selectedReward, setSelectedReward] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);

  // Sample reward data
  const rewards = [
    {
      id: "reward-001",
      title: "Eco-Warrior Badge",
      description: "Unlock a special digital badge showcasing your environmental dedication and share your impact with the community.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      pointsCost: 150,
      category: "digital",
      icon: Badge,
      inStock: true
    },
    {
      id: "reward-002", 
      title: "Organic Seed Packet Bundle",
      description: "Receive a collection of 5 different organic vegetable seeds to start your sustainable garden journey.",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      pointsCost: 300,
      category: "physical",
      icon: Leaf,
      inStock: true
    },
    {
      id: "reward-003",
      title: "Premium Eco-Sticker Pack",
      description: "High-quality vinyl stickers with inspiring environmental messages perfect for water bottles and laptops.",
      image: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      pointsCost: 200,
      category: "physical",
      icon: Star,
      inStock: true
    },
    {
      id: "reward-004",
      title: "Virtual Forest Protector Certificate",
      description: "Official digital certificate recognizing your contribution to forest conservation efforts worldwide.",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      pointsCost: 500,
      category: "digital",
      icon: Award,
      inStock: true
    },
    {
      id: "reward-005",
      title: "Sustainable Living Guide E-Book",
      description: "Comprehensive 50-page digital guide filled with practical tips for reducing your environmental footprint.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      pointsCost: 250,
      category: "digital",
      icon: Package,
      inStock: true
    },
    {
      id: "reward-006",
      title: "Bamboo Travel Utensil Set",
      description: "Complete reusable bamboo utensil set with fork, knife, spoon, and chopsticks in eco-friendly carrying case.",
      image: "https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      pointsCost: 800,
      category: "physical",
      icon: Gift,
      inStock: true
    },
    {
      id: "reward-007",
      title: "Climate Champion Avatar Frame",
      description: "Special digital avatar frame for social media profiles showcasing your climate action commitment.",
      image: "https://images.unsplash.com/photo-1569163139853-de3406a7b7c2?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      pointsCost: 100,
      category: "digital",
      icon: Sparkles,
      inStock: true
    },
    {
      id: "reward-008",
      title: "Eco-Friendly Notebook",
      description: "Beautifully crafted journal made from recycled materials, perfect for planning your green initiatives.",
      image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?ixlib=rb-4.0.3&ixid=M3wxMJA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      pointsCost: 400,
      category: "physical",
      icon: Package,
      inStock: false
    }
  ];

  const categories = [
    { id: 'all', label: 'All Rewards', icon: Gift },
    { id: 'digital', label: 'Digital Rewards', icon: Badge },
    { id: 'physical', label: 'Physical Items', icon: Package }
  ];

  const filteredRewards = selectedCategory === 'all' 
    ? rewards 
    : rewards?.filter(reward => reward?.category === selectedCategory);

  const handleRedeemClick = (reward) => {
    setSelectedReward(reward);
    setShowModal(true);
  };

  const handleRedemptionConfirm = (reward) => {
    if (userPoints >= reward?.pointsCost) {
      setUserPoints(prev => prev - reward?.pointsCost);
      setShowModal(false);
      setSelectedReward(null);
      // Show success message (in real app, would show toast notification)
      console.log(`Successfully redeemed: ${reward?.title}`);
    } else {
      // Show error message for insufficient funds
      console.log('Insufficient eco-points for this reward');
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedReward(null);
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Points Display */}
      <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-success/5 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-heading">
              Action Marketplace
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 font-body">
              Transform Your Environmental Impact into Real Rewards
            </p>
            
            {/* Eco-Points Balance Display */}
            <div className="bg-surface border border-border rounded-2xl p-8 shadow-organic-md inline-block">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Coins className="h-8 w-8 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-muted-foreground font-caption">Your Eco-Points Balance</p>
                  <p className="text-4xl font-bold text-primary font-data">{userPoints?.toLocaleString()}</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 text-success">
                <Leaf className="h-4 w-4" />
                <span className="text-sm font-caption">Every point gets you closer to making a bigger impact!</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Category Filters */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Filter className="h-6 w-6 text-accent" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground font-heading">Reward Categories</h2>
          </div>
          
          <CategoryFilter 
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        </div>

        {/* Rewards Grid */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-semibold text-foreground font-heading">
              Available Rewards ({filteredRewards?.length})
            </h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span>In Stock</span>
              <div className="w-3 h-3 bg-muted-foreground/30 rounded-full ml-4"></div>
              <span>Out of Stock</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRewards?.map((reward) => (
              <RewardCard
                key={reward?.id}
                reward={reward}
                userPoints={userPoints}
                onRedeemClick={handleRedeemClick}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredRewards?.length === 0 && (
            <div className="text-center py-16">
              <div className="p-4 bg-muted/50 rounded-full inline-block mb-4">
                <Gift className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2 font-heading">
                No rewards found
              </h3>
              <p className="text-muted-foreground">
                Try selecting a different category to see available rewards.
              </p>
            </div>
          )}
        </section>

        {/* Motivational Call-to-Action Section */}
        <section className="bg-gradient-to-r from-primary/5 to-success/5 rounded-2xl p-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-4 font-heading">
              Want to Earn More Eco-Points?
            </h3>
            <p className="text-muted-foreground mb-6">
              Complete environmental challenges, participate in community initiatives, and track your 
              sustainable actions to earn more points for amazing rewards!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center justify-center gap-2 text-primary">
                <Leaf className="h-4 w-4" />
                <span>Daily eco-actions</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-accent">
                <Sparkles className="h-4 w-4" />
                <span>Community challenges</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-success">
                <Award className="h-4 w-4" />
                <span>Achievement milestones</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Redemption Modal */}
      {showModal && selectedReward && (
        <RedemptionModal
          reward={selectedReward}
          userPoints={userPoints}
          onConfirm={handleRedemptionConfirm}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
};

export default ActionMarketplace;