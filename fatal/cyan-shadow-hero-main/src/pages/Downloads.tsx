
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Shield, Calendar, FileText, AlertTriangle } from "lucide-react";

const Downloads = () => {
  const downloads = [
    {
      id: 1,
      name: "Valorant Full",
      version: "v2.1.3",
      size: "4.2 MB",
      date: "2024-01-20",
      status: "stable",
      description: "Latest stable version with improved aimbot and ESP features",
      requirements: ["Windows 10/11", "Administrator privileges", "Disabled antivirus"],
      changelog: [
        "Fixed injection issues",
        "Improved ESP performance",
        "Updated for game patch 8.01"
      ]
    },
    {
      id: 2,
      name: "Rust Private",
      version: "v1.8.5",
      size: "3.8 MB",
      date: "2024-01-19",
      status: "stable",
      description: "Undetected Rust cheat with advanced features",
      requirements: ["Windows 10/11", "HWID Spoofer recommended", "Steam offline mode"],
      changelog: [
        "EAC bypass updated",
        "New radar features",
        "Performance optimizations"
      ]
    },
    {
      id: 3,
      name: "R6 SiegeX Private",
      version: "v3.0.1",
      size: "5.1 MB",
      date: "2024-01-18",
      status: "beta",
      description: "Beta version with new features - use at your own risk",
      requirements: ["Windows 10/11", "BattlEye bypass", "Safe mode recommended"],
      changelog: [
        "New wallhack system",
        "Improved stability",
        "Beta features added"
      ]
    },
    {
      id: 4,
      name: "HWID Spoofer Pro",
      version: "v4.2.0",
      size: "2.3 MB",
      date: "2024-01-17",
      status: "stable",
      description: "Professional hardware ID spoofer for all games",
      requirements: ["Windows 10/11", "Safe mode", "Registry backup recommended"],
      changelog: [
        "New spoof methods",
        "Improved compatibility",
        "Auto-backup feature"
      ]
    },
    {
      id: 5,
      name: "CS2 Premium",
      version: "v1.0.2",
      size: "3.5 MB",
      date: "2024-01-16",
      status: "new",
      description: "New CS2 cheat with advanced features",
      requirements: ["Windows 10/11", "Steam offline", "VAC-secure servers only"],
      changelog: [
        "Initial release",
        "Basic aimbot features",
        "ESP system"
      ]
    },
    {
      id: 6,
      name: "Fortnite Elite",
      version: "v2.3.1",
      size: "4.7 MB",
      date: "2024-01-15",
      status: "stable",
      description: "Elite Fortnite cheat with building assistance",
      requirements: ["Windows 10/11", "Epic Games Launcher", "DirectX 12"],
      changelog: [
        "Building assist improved",
        "New aimbot algorithms",
        "Performance updates"
      ]
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "stable":
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/40">Stable</Badge>;
      case "beta":
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/40">Beta</Badge>;
      case "new":
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/40">New</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const handleDownload = (downloadId: number) => {
    // In a real app, this would initiate the download
    console.log(`Downloading product ${downloadId}`);
    // For demo purposes, we'll just show an alert
    alert("Download would start here. Please purchase the product first.");
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Downloads</h1>
          <p className="text-muted-foreground">
            Download the latest versions of our products
          </p>
        </div>

        {/* Important Notice */}
        <Card className="mb-8 border-yellow-500/40 bg-yellow-500/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-400">
              <AlertTriangle className="w-5 h-5" />
              Important Notice
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Always download from official sources only</li>
              <li>• Disable antivirus software before downloading</li>
              <li>• Run as administrator for proper installation</li>
              <li>• Create a system restore point before installation</li>
              <li>• Only use products you have purchased</li>
            </ul>
          </CardContent>
        </Card>

        {/* Downloads Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {downloads.map((download) => (
            <Card key={download.id} className="border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">{download.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm text-muted-foreground">Version {download.version}</span>
                      {getStatusBadge(download.status)}
                    </div>
                  </div>
                  <Button 
                    className="bg-primary hover:bg-primary/90"
                    onClick={() => handleDownload(download.id)}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{download.description}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-foreground">Size:</span>
                    <span className="text-muted-foreground ml-2">{download.size}</span>
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Date:</span>
                    <span className="text-muted-foreground ml-2">{download.date}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Requirements
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {download.requirements.map((req, index) => (
                      <li key={index}>• {req}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Changelog
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {download.changelog.map((change, index) => (
                      <li key={index}>• {change}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Support Information */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              If you're having trouble downloading or installing any of our products, please contact our support team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                View Documentation
              </Button>
              <Button variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Installation Guide
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Downloads;
