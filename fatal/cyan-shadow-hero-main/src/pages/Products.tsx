
import Layout from "@/components/Layout";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Filter, CheckCircle } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { products } from "@/data/products";

const Products = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGames, setSelectedGames] = useState<string[]>([
    searchParams.get("game") || ""
  ].filter(Boolean));
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });

  const games = [
    { id: "fortnite", name: "Fortnite" },
    { id: "Accounts", name: "Accounts" },
    { id: "hwid", name: "HWID" },
  ];

  const handleGameToggle = (gameId: string) => {
    setSelectedGames(prev => 
      prev.includes(gameId) 
        ? prev.filter(id => id !== gameId)
        : [...prev, gameId]
    );
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGame = selectedGames.length === 0 || selectedGames.includes(product.game);
    const matchesPrice = 
      (priceRange.min === "" || product.price >= parseFloat(priceRange.min)) &&
      (priceRange.max === "" || product.price <= parseFloat(priceRange.max));
    
    return matchesSearch && matchesGame && matchesPrice;
  });

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 overflow-x-hidden">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Products</h1>
          <p className="text-muted-foreground">
            Discover our premium gaming enhancers
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6 sm:mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2 w-full sm:w-auto">
                <Filter className="w-4 h-4" />
                Filters
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80 p-4 bg-background border border-border z-50">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Games</h4>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {games.map(game => (
                      <div key={game.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={game.id}
                          checked={selectedGames.includes(game.id)}
                          onCheckedChange={() => handleGameToggle(game.id)}
                        />
                        <label htmlFor={game.id} className="text-sm cursor-pointer">{game.name}</label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Price Range</h4>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Min"
                      type="number"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                    />
                    <Input
                      placeholder="Max"
                      type="number"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <Card 
              key={product.id} 
              className="bg-card border-border hover:border-primary/50 transition-colors cursor-pointer group relative overflow-hidden rounded-xl shadow-lg"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <CardHeader className="p-0">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img 
                    src={product.cardImage} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    {product.badges.map((badge, index) => (
                      <Badge 
                        key={index} 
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

        {filteredProducts.length === 0 && (
          <div className="text-center py-8 sm:py-12">
            <p className="text-muted-foreground">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Products;
