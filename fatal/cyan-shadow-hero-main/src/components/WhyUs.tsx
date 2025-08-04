
import { Shield, Star, Users } from "lucide-react";

const WhyUs = () => {
  const reasons = [
    {
      icon: Shield,
      title: "100% Undetected",
      description: "Our cheats are regularly updated and have never been detected by anti-cheat systems."
    },
    {
      icon: Star,
      title: "Top Quality",
      description: "Premium features and smooth performance with regular updates and improvements."
    },
    {
      icon: Users,
      title: "24/7 Support",
      description: "Get help anytime with our dedicated support team and active community."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-20">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-6 sm:mb-8 md:mb-12 text-center">
        Why Choose <span className="text-primary">Us</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reasons.map((reason, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-lg p-6 text-center hover:bg-gray-700 transition-colors"
          >
            <div className="flex justify-center mb-4">
              <reason.icon className="w-12 h-12 text-cyan-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">{reason.title}</h3>
            <p className="text-gray-300 leading-relaxed">{reason.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyUs;
