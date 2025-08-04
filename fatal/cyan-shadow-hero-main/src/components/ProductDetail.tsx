
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Star, CheckCircle, Monitor, Users, MessageCircle, Download, CreditCard, ShoppingCart } from "lucide-react";
import { products } from "@/data/products";

interface ProductDetailProps {
  productId: string;
}

export const ProductDetail = ({ productId }: ProductDetailProps) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedDuration, setSelectedDuration] = useState("1-month");

  const product = products.find(p => p.id === parseInt(productId));

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Product not found</h2>
          <p className="text-muted-foreground">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const selectedDurationData = product.durations.find(d => d.value === selectedDuration);
  const currentPrice = selectedDurationData ? product.price * selectedDurationData.multiplier : product.price;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left side - Images */}
          <div className="space-y-6">
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-muted to-card rounded-2xl overflow-hidden border border-border/50 shadow-xl">
                <img 
                  src={product.images[selectedImage]} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {product.badges.map((badge, index) => (
                  <Badge 
                    key={index} 
                    className={`${
                      badge === "UNDETECTED" 
                        ? "bg-green-500/20 text-green-400 border-green-500/40" 
                        : "bg-primary/20 text-primary border-primary/40"
                    } px-4 py-2 rounded-xl font-medium shadow-lg backdrop-blur-sm`}
                  >
                    {badge === "UNDETECTED" && <Shield className="w-4 h-4 mr-2" />}
                    {badge}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === index 
                      ? 'border-primary shadow-lg shadow-primary/20' 
                      : 'border-border/50 hover:border-border'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right side - Product Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold mb-4 text-foreground">{product.name}</h1>
              <p className="text-muted-foreground text-lg leading-relaxed">{product.description}</p>
            </div>

            {/* Duration Selection */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
                <Download className="w-5 h-5" />
                Select Duration
              </h3>
              <div className="space-y-3">
                {product.durations.map(duration => (
                  <div
                    key={duration.value}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedDuration === duration.value
                        ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                        : 'border-border/50 bg-card hover:border-border'
                    }`}
                    onClick={() => setSelectedDuration(duration.value)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-lg font-medium text-foreground">
                        {duration.label}
                      </div>
                      <div className="text-2xl font-bold text-foreground">
                        ${(product.price * duration.multiplier).toFixed(2)}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDuration(duration.value);
                        }}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Purchase
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button 
                variant="outline" 
                className="w-full border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground py-3"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Purchase with PayPal
              </Button>
            </div>

            {/* Product Details Tabs */}
            <Tabs defaultValue="features" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-muted/50 rounded-xl">
                <TabsTrigger 
                  value="features" 
                  className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Features
                </TabsTrigger>
                <TabsTrigger 
                  value="compatibility" 
                  className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Monitor className="w-4 h-4 mr-2" />
                  Compatibility
                </TabsTrigger>
                <TabsTrigger 
                  value="reviews" 
                  className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Reviews
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="features" className="mt-6 space-y-4">
                <div className="grid gap-3">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border/50">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-foreground font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="compatibility" className="mt-6 space-y-4">
                <div className="grid gap-3">
                  {product.compatibility.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border/50">
                      <Monitor className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="reviews" className="mt-6 space-y-4">
                {product.reviews.map((review, index) => (
                  <Card key={index} className="border-border/50">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                          <Users className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-semibold text-foreground">{review.user}</span>
                        <div className="flex ml-auto">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};
