import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertCircle, XCircle, Clock } from "lucide-react";

const Status = () => {
  const services = [
    { name: "Permanent Spoofer", status: "operational", uptime: "99.9%" },
    { name: "Temporary Spoofer", status: "Developing", uptime: "99.8%" },
    { name: "Fortnite Private", status: "Developing", uptime: "99.5%" },
    { name: "Fortnite Slotted", status: "Developing", uptime: "99.6%" },
  ];

  const incidents = [
    {
      id: 1,
      title: "Estimated Release - Temporary Spoofer",
      status: "Developing",
      date: "2025-07-29 2:30 EST",
      description: "Spoofer will go live on this date.",
    },
    {
      id: 2,
      title: "Fortnite Private",
      status: "Developing",
      date: "2025-07-31 12:15 EST",
      description: "ETA of Fortnite Private.",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
        case "Developing":
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case "outage":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "operational":
        return <Badge className="bg-green-500/20 text-green-500">Operational</Badge>;
      case "developing":
        return <Badge className="bg-yellow-500/20 text-yellow-500">Maintenance</Badge>;
      case "outage":
        return <Badge className="bg-red-500/20 text-red-500">Outage</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">System Status</h1>
          <p className="text-muted-foreground">
            Monitor the status of all Fatal Services systems and services
          </p>
        </div>

        {/* Overall Status */}
        <Card className="mb-8 bg-card/60 backdrop-blur-sm border-border/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              All Systems Operational
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              All services are running smoothly with no reported issues.
            </p>
          </CardContent>
        </Card>

        {/* Services Status */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Services</h2>
          <div className="grid gap-4">
            {services.map((service, index) => (
              <Card key={index} className="bg-card/60 backdrop-blur-sm border-border/40">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(service.status)}
                      <h3 className="font-medium">{service.name}</h3>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">
                        {service.uptime} uptime
                      </span>
                      {getStatusBadge(service.status)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Incidents */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Recent Incidents</h2>
          <div className="space-y-4">
            {incidents.map((incident) => (
              <Card key={incident.id} className="bg-card/60 backdrop-blur-sm border-border/40">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{incident.title}</CardTitle>
                    <Badge variant={incident.status === "resolved" ? "default" : "secondary"}>
                      {incident.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{incident.date}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{incident.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Status;
