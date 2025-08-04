
import Layout from "@/components/Layout";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, Settings, Download } from "lucide-react";

const Docs = () => {
  const [selectedProduct, setSelectedProduct] = useState("valorant");

  const products = [
    { id: "valorant", name: "Valorant", icon: "🎯" },
    { id: "rust", name: "Rust", icon: "🦀" },
    { id: "r6", name: "R6 Siege", icon: "🏢" },
    { id: "cs2", name: "CS2", icon: "🔫" },
    { id: "fortnite", name: "Fortnite", icon: "🏗️" },
    { id: "hwid", name: "HWID Spoofer", icon: "🛡️" },
  ];

  const docsData = {
    valorant: {
      errors: [
        {
          title: "Injection Failed",
          description: "The cheat fails to inject into the game process",
          solution: "Restart the game and run the cheat as administrator. Make sure Windows Defender is disabled.",
          type: "error"
        },
        {
          title: "Features Not Working",
          description: "Aimbot or ESP features are not functioning properly",
          solution: "Check if the game has updated. Download the latest version from the downloads page.",
          type: "warning"
        },
        {
          title: "Game Crashing",
          description: "Valorant crashes when the cheat is loaded",
          solution: "Verify game files through Riot Client and ensure no other cheats are running.",
          type: "error"
        }
      ]
    },
    rust: {
      errors: [
        {
          title: "EAC Detection",
          description: "Easy Anti-Cheat is detecting the cheat",
          solution: "Use the HWID spoofer before launching. Make sure you're using the latest version.",
          type: "error"
        },
        {
          title: "Aimbot Not Locking",
          description: "Aimbot is not targeting enemies properly",
          solution: "Adjust the FOV settings in the cheat menu. Ensure you're not moving while aiming.",
          type: "warning"
        }
      ]
    },
    r6: {
      errors: [
        {
          title: "BattlEye Bypass Failed",
          description: "BattlEye is preventing the cheat from working",
          solution: "Restart your PC and launch the cheat before the game. Use the provided bypass tool.",
          type: "error"
        },
        {
          title: "ESP Not Showing",
          description: "Enemy ESP is not visible in-game",
          solution: "Press the ESP toggle key (default: INSERT) and check if overlays are enabled.",
          type: "info"
        }
      ]
    },
    cs2: {
      errors: [
        {
          title: "VAC Detection Warning",
          description: "Potential VAC detection risk",
          solution: "Use non-VAC servers only. Enable stream-proof mode in settings.",
          type: "warning"
        },
        {
          title: "Cheat Menu Not Opening",
          description: "Cannot access the cheat configuration menu",
          solution: "Press the menu key (default: HOME) while in-game. Check if the cheat is properly injected.",
          type: "info"
        }
      ]
    },
    fortnite: {
      errors: [
        {
          title: "Memory Access Error",
          description: "Cheat cannot read game memory",
          solution: "Run the cheat as administrator and disable Windows Defender real-time protection.",
          type: "error"
        },
        {
          title: "Building Assist Not Working",
          description: "Automated building features are not functioning",
          solution: "Ensure you have enough materials and the feature is enabled in settings.",
          type: "warning"
        }
      ]
    },
    hwid: {
      errors: [
        {
          title: "Spoof Failed",
          description: "Hardware ID spoofing was unsuccessful",
          solution: "Restart in safe mode and run the spoofer. Clear registry entries manually if needed.",
          type: "error"
        },
        {
          title: "Registry Access Denied",
          description: "Cannot modify registry entries",
          solution: "Run as administrator with full registry permissions. Disable UAC temporarily.",
          type: "warning"
        }
      ]
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "error":
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case "warning":
        return <Info className="w-5 h-5 text-yellow-500" />;
      case "info":
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      default:
        return <Info className="w-5 h-5 text-gray-500" />;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "error":
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/40">Error</Badge>;
      case "warning":
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/40">Warning</Badge>;
      case "info":
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/40">Info</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Documentation</h1>
          <p className="text-muted-foreground">
            Find solutions to common issues and learn how to use our products effectively
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Product Tabs - Left Side */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Products
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {products.map((product) => (
                  <Button
                    key={product.id}
                    variant={selectedProduct === product.id ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setSelectedProduct(product.id)}
                  >
                    <span className="mr-2">{product.icon}</span>
                    {product.name}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Content - Right Side */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold text-foreground">
                  {products.find(p => p.id === selectedProduct)?.name} Documentation
                </h2>
                <span className="text-2xl">
                  {products.find(p => p.id === selectedProduct)?.icon}
                </span>
              </div>

              {/* Errors and Solutions */}
              <div className="space-y-4">
                {docsData[selectedProduct as keyof typeof docsData]?.errors.map((error, index) => (
                  <Card key={index} className="border-border/50">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {getTypeIcon(error.type)}
                          <CardTitle className="text-lg">{error.title}</CardTitle>
                        </div>
                        {getTypeBadge(error.type)}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium text-foreground mb-2">Description:</h4>
                        <p className="text-muted-foreground">{error.description}</p>
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground mb-2">Solution:</h4>
                        <p className="text-muted-foreground">{error.solution}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Additional Resources */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Additional Resources
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Button variant="outline" className="w-full">
                      <Download className="w-4 h-4 mr-2" />
                      Download Latest Version
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Settings className="w-4 h-4 mr-2" />
                      Configuration Guide
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    For more help, contact our support team through the chat widget or join our Discord server.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Docs;
