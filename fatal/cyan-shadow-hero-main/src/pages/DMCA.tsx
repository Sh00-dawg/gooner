import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const DMCA = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">DMCA Policy</h1>
          <p className="text-muted-foreground">
            Last updated: January 15, 2024
          </p>
        </div>

        <div className="space-y-6">
          <Card className="bg-card/60 backdrop-blur-sm border-border/40">
            <CardHeader>
              <CardTitle>Copyright Infringement Claims</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Fatal Services respects the intellectual property rights of others and expects our users to do the same.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-sm border-border/40">
            <CardHeader>
              <CardTitle>Filing a Claim</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                If you believe that your copyrighted work has been copied in a way that constitutes copyright infringement and is accessible on Fatal Services, please notify our DMCA agent.
              </p>
              <p className="text-muted-foreground">
                To file a copyright infringement notification with us, you will need to send a written communication that includes substantially the following:
              </p>
              <ul className="list-disc list-inside text-muted-foreground">
                <li>A physical or electronic signature of a person authorized to act on behalf of the owner of the copyright that has been allegedly infringed.</li>
                <li>Identification of the copyrighted work claimed to have been infringed.</li>
                <li>Identification of the material that is claimed to be infringing and information reasonably sufficient to permit us to locate the material.</li>
                <li>Your contact information, including your address, telephone number, and an email address.</li>
                <li>A statement that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.</li>
                <li>A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the owner of the copyright that is allegedly infringed.</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-sm border-border/40">
            <CardHeader>
              <CardTitle>DMCA Agent Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Our designated DMCA agent to receive notifications of claimed infringement can be reached as follows:
              </p>
              <ul className="list-disc list-inside text-muted-foreground">
                <li>DMCA Agent: [Your DMCA Agent Name]</li>
                <li>Email: [Your DMCA Agent Email]</li>
                <li>Address: [Your DMCA Agent Address]</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-sm border-border/40">
            <CardHeader>
              <CardTitle>Counter-Notification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                If you believe that material you posted on Fatal Services was removed or access to it was disabled by mistake or misidentification, you may file a counter-notification with us.
              </p>
              <p className="text-muted-foreground">
                To file a counter-notification with us, you must provide a written communication that includes substantially the following:
              </p>
              <ul className="list-disc list-inside text-muted-foreground">
                <li>Your physical or electronic signature.</li>
                <li>Identification of the material that has been removed or to which access has been disabled and the location at which the material appeared before it was removed or access to it was disabled.</li>
                <li>A statement under penalty of perjury that you have a good faith belief that the material was removed or disabled as a result of mistake or misidentification of the material to be removed or disabled.</li>
                <li>Your name, address, and telephone number, and a statement that you consent to the jurisdiction of the federal district court for the judicial district in which your address is located, or if your address is outside of the United States, for any judicial district in which Fatal Services may be found, and that you will accept service of process from the person who provided notification of the alleged infringement.</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card/60 backdrop-blur-sm border-border/40">
            <CardHeader>
              <CardTitle>Repeat Infringers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Fatal Services may, in appropriate circumstances, terminate the accounts of repeat infringers.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default DMCA;
