import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CommunityStatsSection = () => {
  const stats = [
    {
      id: 1,
      icon: 'Users',
      value: '15,247',
      label: 'Active Members',
      description: 'Health-conscious Sri Lankans on their wellness journey',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20'
    },
    {
      id: 2,
      icon: 'BookOpen',
      value: '2,580',
      label: 'Traditional Recipes',
      description: 'Authentic dishes with complete nutritional analysis',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20'
    },
    {
      id: 3,
      icon: 'TrendingUp',
      value: '98.2%',
      label: 'Success Rate',
      description: 'Members achieving their health goals with cultural foods',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20'
    },
    {
      id: 4,
      icon: 'MessageCircle',
      value: '8,450',
      label: 'Recipe Shares',
      description: 'Family recipes shared and improved by our community',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20'
    },
    {
      id: 5,
      icon: 'Award',
      value: '1,200+',
      label: 'Health Milestones',
      description: 'Celebrated achievements in weight loss, diabetes management, and more',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20'
    },
    {
      id: 6,
      icon: 'Heart',
      value: '45,000+',
      label: 'Lives Improved',
      description: 'Including family members influenced by our community',
      color: 'text-error',
      bgColor: 'bg-error/10',
      borderColor: 'border-error/20'
    }
  ];

  const achievements = [
    {
      title: 'Featured in Health Ministry Report',
      description: 'Recognized for promoting traditional nutrition awareness',
      icon: 'FileText',
      date: 'November 2024'
    },
    {
      title: 'Partnership with Ayurveda College',
      description: 'Collaborating on traditional medicine integration',
      icon: 'Handshake',
      date: 'October 2024'
    },
    {
      title: 'Community Recipe Book Published',
      description: '500 best family recipes compiled by our members',
      icon: 'Book',
      date: 'September 2024'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-card to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full border border-accent/20 mb-4">
            <Icon name="BarChart3" size={16} />
            <span className="text-sm font-medium font-poppins">Community Impact</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold font-poppins text-foreground mb-4">
            Growing Together,
            <span className="block text-primary">Thriving Together</span>
          </h2>
          
          <p className="text-lg text-muted-foreground font-inter max-w-3xl mx-auto">
            Join thousands of Sri Lankans who are transforming their health while celebrating their food heritage. 
            Our community grows stronger every day.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {stats?.map((stat) => (
            <div
              key={stat?.id}
              className={`bg-card rounded-2xl p-6 heritage-shadow organic-transition hover:shadow-lg border ${stat?.borderColor} group`}
            >
              <div className="flex items-start space-x-4">
                <div className={`${stat?.bgColor} ${stat?.color} p-3 rounded-xl group-hover:scale-110 organic-transition`}>
                  <Icon name={stat?.icon} size={24} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className={`text-2xl font-bold font-poppins ${stat?.color} mb-1`}>
                    {stat?.value}
                  </div>
                  <div className="font-semibold text-foreground font-poppins mb-2">
                    {stat?.label}
                  </div>
                  <p className="text-sm text-muted-foreground font-inter leading-relaxed">
                    {stat?.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Achievements */}
        <div className="bg-background rounded-2xl p-8 heritage-shadow border border-border">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-semibold font-poppins text-foreground mb-2">
                Recent Achievements
              </h3>
              <p className="text-muted-foreground font-inter">
                Milestones that make us proud of our cultural wellness mission
              </p>
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
                <Icon name="Trophy" size={16} />
                <span className="text-sm font-medium font-poppins">Recognition</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {achievements?.map((achievement, index) => (
              <div key={index} className="bg-muted rounded-xl p-6 organic-transition hover:bg-card">
                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 text-primary p-2 rounded-lg">
                    <Icon name={achievement?.icon} size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground font-poppins mb-1">
                      {achievement?.title}
                    </h4>
                    <p className="text-sm text-muted-foreground font-inter mb-2">
                      {achievement?.description}
                    </p>
                    <div className="text-xs text-primary font-medium">
                      {achievement?.date}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Community CTA */}
          <div className="text-center pt-6 border-t border-border">
            <h4 className="text-xl font-semibold font-poppins text-foreground mb-4">
              Be Part of Our Growing Community
            </h4>
            <p className="text-muted-foreground font-inter mb-6 max-w-2xl mx-auto">
              Connect with like-minded individuals, share your family recipes, and celebrate health milestones together. 
              Your journey is more meaningful when shared.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/community">
                <Button variant="default" size="lg" iconName="Users" iconPosition="right">
                  Join Community
                </Button>
              </Link>
              <Link to="/expert-consultation">
                <Button variant="outline" size="lg" iconName="UserCheck" iconPosition="right">
                  Get Expert Guidance
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Live Activity Feed Preview */}
        <div className="mt-12 bg-card rounded-2xl p-6 heritage-shadow border border-border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold font-poppins text-foreground">
              Live Community Activity
            </h3>
            <div className="flex items-center space-x-2 text-success">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Live</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                <Icon name="Plus" size={12} />
              </div>
              <span className="text-muted-foreground">
                <span className="font-medium text-foreground">Priya K.</span> shared a healthy Kottu recipe
              </span>
              <span className="text-xs text-muted-foreground ml-auto">2 min ago</span>
            </div>

            <div className="flex items-center space-x-3 text-sm">
              <div className="w-8 h-8 bg-success/10 text-success rounded-full flex items-center justify-center">
                <Icon name="Trophy" size={12} />
              </div>
              <span className="text-muted-foreground">
                <span className="font-medium text-foreground">Roshan M.</span> reached his weight loss goal
              </span>
              <span className="text-xs text-muted-foreground ml-auto">5 min ago</span>
            </div>

            <div className="flex items-center space-x-3 text-sm">
              <div className="w-8 h-8 bg-secondary/10 text-secondary rounded-full flex items-center justify-center">
                <Icon name="MessageCircle" size={12} />
              </div>
              <span className="text-muted-foreground">
                <span className="font-medium text-foreground">Anjali P.</span> started a discussion about breakfast options
              </span>
              <span className="text-xs text-muted-foreground ml-auto">8 min ago</span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-border text-center">
            <Link to="/community">
              <Button variant="ghost" size="sm" iconName="ArrowRight" iconPosition="right">
                View All Activity
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityStatsSection;