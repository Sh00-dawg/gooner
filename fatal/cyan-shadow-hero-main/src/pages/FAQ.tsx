import Layout from "@/components/Layout";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search } from "lucide-react";

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const faqCategories = [
    {
      title: "General Questions",
      questions: [
        {
          question: "What is Fatal Services?",
          answer: "Fatal Services is a premium gaming cheat provider offering undetected hacks and cheats for popular games like CS2, Valorant, Apex Legends, and more."
        },
        {
          question: "Are your cheats safe to use?",
          answer: "Yes, all our cheats are developed with advanced anti-detection technology and are regularly updated to remain undetected by game security systems."
        },
        {
          question: "How do I get started?",
          answer: "Simply create an account, choose your desired product, complete the purchase, and follow our installation guide to get started."
        }
      ]
    },
    {
      title: "Products & Features",
      questions: [
        {
          question: "What games do you support?",
          answer: "We support Counter-Strike 2, Valorant, Apex Legends, Call of Duty, Fortnite, PUBG, Rainbow Six Siege, and Overwatch 2."
        },
        {
          question: "What features are included?",
          answer: "Our cheats include aimbot, wallhack, ESP, triggerbot, recoil control, and many other features depending on the specific product."
        },
        {
          question: "How often are products updated?",
          answer: "We update our products regularly, usually within hours of game updates to ensure continued functionality and security."
        }
      ]
    },
    {
      title: "Payment & Billing",
      questions: [
        {
          question: "What payment methods do you accept?",
          answer: "We accept credit cards, PayPal, cryptocurrency, and other secure payment methods."
        },
        {
          question: "Are there any recurring charges?",
          answer: "Most products are sold with subscription-based pricing. Check individual product pages for specific billing cycles."
        },
        {
          question: "Can I get a refund?",
          answer: "Yes, we offer refunds within 24 hours of purchase if the product doesn't work as advertised. Please see our refund policy for details."
        }
      ]
    },
    {
      title: "Technical Support",
      questions: [
        {
          question: "How do I install the cheat?",
          answer: "After purchase, you'll receive detailed installation instructions and access to our support team for assistance."
        },
        {
          question: "What if I get detected?",
          answer: "While rare, if you experience detection issues, contact our support team immediately. We provide replacements and assistance."
        },
        {
          question: "System requirements?",
          answer: "Requirements vary by product. Generally, you need Windows 10/11, sufficient RAM, and the target game installed."
        }
      ]
    }
  ];

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h1>
          <p className="text-muted-foreground">
            Find answers to common questions about our products and services
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search FAQ..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {filteredCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="bg-card/60 backdrop-blur-sm border-border/40">
              <CardHeader>
                <CardTitle className="text-2xl">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  {category.questions.map((faq, questionIndex) => (
                    <AccordionItem key={questionIndex} value={`item-${categoryIndex}-${questionIndex}`}>
                      <AccordionTrigger className="text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-muted-foreground">{faq.answer}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No FAQ items found matching your search.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default FAQ;
