
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Zap, Users, Headphones, Settings, Star, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { products } from "@/data/products";
import WhyUs from "./WhyUs";

const Hero = () => {
  const navigate = useNavigate();

  const features = [
    { icon: Shield, text: "Undetected & Secure" },
    { icon: Zap, text: "High Performance" },
    { icon: Users, text: "24/7 Community" },
    { icon: Headphones, text: "Premium Support" },
    { icon: Settings, text: "Easy Setup" },
    { icon: Star, text: "Top Rated" },
  ];

  const supportedGames = [
    { name: "PERMANENT SPOOFER", filter: "Permanent Spoofer", image: "/perm.svg" },
    { name: "TEMPORARY SPOOFER", filter: "Temporary Spoofer", image: "/temp.svg" },
    { name: "FORTNITE PRIVATE", filter: "Fortnite Private", image: "/private.svg", comingSoon: true },
    { name: "FORTNITE SLOTTED", filter: "Fortnite Slotted", image: "/slotted.svg", comingSoon: true },
  ];

  const featuredProducts = products.filter(product => product.isFeatured);

  const handleGameClick = (gameFilter: string) => {
    navigate(`/products?game=${gameFilter}`);
  };

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-4 sm:space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="space-y-3 sm:space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Elite Gaming
                <span className="text-primary block">Advantage</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
                Dominate every match with our premium cheats and hacks. 
                Undetected, reliable, and designed for winners.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="lg" className="text-base sm:text-lg px-6 sm:px-8 py-2 sm:py-3">
                Get Started Now
              </Button>
              <Button variant="hero-outline" size="lg" className="text-base sm:text-lg px-6 sm:px-8 py-2 sm:py-3" onClick={() => navigate('/products')}>
                View Products
              </Button>
            </div>
          </div>

          {/* Right Content - Real YouTube Video */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              {/* Background glow effect */}
              <div className="absolute inset-0 bg-primary/20 rounded-lg blur-2xl"></div>
              
              {/* YouTube Video */}
              <div className="relative z-10 w-full aspect-video rounded-lg overflow-hidden">
                <iframe
                  src="https://www.youtube.com/embed?v=Of14la-wtrM"
                  title="Fatal Services Showcase"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Moving Features Bar - Left Direction */}
      <div className="border-y border-border/20 bg-card/40 backdrop-blur-sm py-6 sm:py-8 overflow-hidden">
        <div className="flex animate-scroll-left whitespace-nowrap">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="flex items-center gap-8 sm:gap-12 md:gap-16 px-8 sm:px-12 md:px-16">
              {features.slice(0, 5).map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 sm:gap-4 md:gap-6 text-muted-foreground">
                  <feature.icon className="w-6 sm:w-8 md:w-10 h-6 sm:h-8 md:h-10 text-primary" />
                  <span className="text-lg sm:text-xl md:text-2xl font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Supported Games Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-6 sm:mb-8 md:mb-12 text-center">Supported Games</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {supportedGames.map((game, index) => (
            <Card 
              key={index} 
              className="bg-gradient-to-br from-primary/80 to-primary/60 border-primary/40 hover:border-primary/60 transition-colors cursor-pointer group relative overflow-hidden"
              onClick={() => handleGameClick(game.filter)}
            >
              <CardContent className="p-0">
                <div className="aspect-[4/3] relative overflow-hidden group-hover:scale-105 transition-transform">
                  <img 
                    src={game.image} 
                    alt={game.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  {game.comingSoon && (
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-blue-500 text-white text-xs px-3 py-1 rounded-lg">COMING SOON</Badge>
                    </div>
                  )}
                  <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4">
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-white tracking-wide">{game.name}</h3>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Moving Features Bar - Right Direction */}
      <div className="border-y border-border/20 bg-card/40 backdrop-blur-sm py-6 sm:py-8 overflow-hidden">
        <div className="flex animate-scroll-right whitespace-nowrap">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="flex items-center gap-8 sm:gap-12 md:gap-16 px-8 sm:px-12 md:px-16">
              {features.slice(0, 5).map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 sm:gap-4 md:gap-6 text-muted-foreground">
                  <feature.icon className="w-6 sm:w-8 md:w-10 h-6 sm:h-8 md:h-10 text-primary" />
                  <span className="text-lg sm:text-xl md:text-2xl font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-6 sm:mb-8 md:mb-12 text-center">
          Featured <span className="text-primary">Products</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {featuredProducts.map((product) => (
            <Card 
              key={product.id} 
              className="bg-card border-border hover:border-primary/50 transition-colors cursor-pointer group relative overflow-hidden rounded-xl shadow-lg"
              onClick={() => handleProductClick(product.id)}
            >
              <CardHeader className="p-0">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img 
                    src={product.cardImage} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    {product.badges.map((badge, badgeIndex) => (
                      <Badge 
                        key={badgeIndex} 
                        className={`text-xs px-3 py-1 rounded-xl ${
                          badge === "UNDETECTED" 
                            ? "bg-green-500/20 text-green-400 border-green-500/40" 
                            : "bg-primary/20 text-primary border-primary/40"
                        }`}
                      >
                        {badge === "UNDETECTED" && <CheckCircle className="w-3 h-3 mr-1" />}
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 bg-card">
                <CardTitle className="text-lg mb-3 text-foreground">{product.name}</CardTitle>
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.features.map((feature, index) => (
                    <span key={index} className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">{feature}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-foreground">${product.price}</span>
                    <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                  </div>
                  <Button variant="default" className="bg-primary hover:bg-primary/90">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Purchase
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button 
            variant="outline" 
            className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={() => navigate('/products')}
          >
            View All Products →
          </Button>
        </div>
      </div>

      {/* Why Us Section */}
      <WhyUs />
    </div>
  );
};

export default Hero;
