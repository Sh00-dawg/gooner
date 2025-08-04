import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Refund = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Refund Policy</h1>
          <p className="text-muted-foreground">
            Last updated: January 15, 2024
          </p>
        </div>

        <div className="space-y-6">
          <Card className="bg-card/60 backdrop-blur-sm border-border/40">
            <CardHeader>
              <CardTitle>24-Hour Refund Window</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                We offer a 24-hour refund window for all purchases. If you're not satisfied with your purchase, you can request a refund within 24 hours of your purchase date.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-sm border-border/40">
            <CardHeader>
              <CardTitle>Eligibility for Refund</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                To be eligible for a refund, you must meet the following criteria:
              </p>
              <ul className="list-disc pl-5 text-muted-foreground">
                <li>The refund request must be made within 24 hours of the purchase date.</li>
                <li>The product must not be working as advertised.</li>
                <li>You must provide sufficient evidence to support your claim.</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-sm border-border/40">
            <CardHeader>
              <CardTitle>How to Request a Refund</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                To request a refund, please follow these steps:
              </p>
              <ol className="list-decimal pl-5 text-muted-foreground">
                <li>Contact our support team via email or Discord.</li>
                <li>Provide your order number and a detailed explanation of the issue.</li>
                <li>Attach any relevant screenshots or videos that demonstrate the problem.</li>
              </ol>
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-sm border-border/40">
            <CardHeader>
              <CardTitle>Refund Processing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Once your refund request is received and approved, we will process the refund within 7-10 business days. The refund will be issued to the original payment method used for the purchase.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-sm border-border/40">
            <CardHeader>
              <CardTitle>Non-Refundable Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                The following items are non-refundable:
              </p>
              <ul className="list-disc pl-5 text-muted-foreground">
                <li>Products that have been used for more than 24 hours.</li>
                <li>Products that have been intentionally tampered with or modified.</li>
                <li>Refund requests made after the 24-hour refund window.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Refund;
