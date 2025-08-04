import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate, useLocation } from "react-router-dom";
import { ChatSupport } from "@/components/ChatSupport";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navTabs = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Status", path: "/status" },
    { name: "Reviews", path: "/reviews" },
    { name: "FAQ", path: "/faq" },
    { name: "Discord", path: "/discord" },
  ];

  return (
    <div className="min-h-screen bg-hero-gradient">
      {/* Top Navigation */}
      <nav className="border-b border-border/20 bg-card/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-foreground cursor-pointer" onClick={() => navigate("/")}>
              Fatal Services
            </h1>
            <Badge variant="glow">BEST CHEATS</Badge>
          </div>
        </div>
      </nav>

      {/* Secondary Navigation */}
      <div className="border-b border-border/20 bg-card/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-8 py-3">
            {navTabs.map((tab) => (
              <button
                key={tab.name}
                onClick={() => navigate(tab.path)}
                className={`px-4 py-2 text-sm font-medium transition-colors rounded-md ${
                  location.pathname === tab.path
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Page Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-card/80 backdrop-blur-sm border-t border-border/20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-foreground">Fatal Services</h3>
                <Badge variant="glow">BEST CHEATS</Badge>
              </div>
              <p className="text-muted-foreground text-sm">
                Premium gaming cheats and hacks for competitive players worldwide.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Products</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/products?game=Permanent Spoofer" className="hover:text-primary transition-colors">Permanent Spoofer</a></li>
                <li><a href="/products?game=Temporary Spoofer" className="hover:text-primary transition-colors">Temporary Spoofer</a></li>
                <li><a href="/products?game=Fortnite Private" className="hover:text-primary transition-colors">Fortnite Private</a></li>
                <li><a href="/products?game=Fortnite Slotted" className="hover:text-primary transition-colors">Fortnite Slotted</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/faq" className="hover:text-primary transition-colors">FAQ</a></li>
                <li><a href="https://discord.gg/fatalware" className="hover:text-primary transition-colors">Discord</a></li>
                <li><a href="/status" className="hover:text-primary transition-colors">Status</a></li>
                <li><a href="https://vouchvault.cc/FatalServices" className="hover:text-primary transition-colors">Reviews</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="/refund" className="hover:text-primary transition-colors">Refund Policy</a></li>
                <li><a href="/dmca" className="hover:text-primary transition-colors">DMCA</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border/20 mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Fatal Services. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Chat Support */}
      <ChatSupport />
    </div>
  );
};

export default Layout;
