
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, X, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  hasDropdown?: boolean;
  onCategorySelect?: (category: string) => void;
}

interface ChatSession {
  category: string;
  answers: Record<string, string>;
  currentQuestionIndex: number;
  isComplete: boolean;
}

const supportCategories = {
  "Product Support": {
    questions: [
      "Which product are you having issues with?",
      "Please describe the issue you're experiencing:",
      "What steps have you already tried?",
      "What's your email/Discord username?"
    ]
  },
  "Purchase Support": {
    questions: [
      "What product are you trying to purchase?",
      "What payment method are you using?",
      "Describe the issue you're experiencing:",
      "What's your email/Discord username?"
    ]
  },
  "Key Reset": {
    questions: [
      "Which product key needs to be reset?",
      "What's the reason for the reset?",
      "What's your email/Discord username?"
    ]
  }
};

export const ChatSupport = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [session, setSession] = useState<ChatSession | null>(null);

  const sendToDiscord = async (category: string, answers: Record<string, string>) => {
      const webhookUrl = "https://discord.com/api/webhooks/1397451074197258281/c-rnFGSEvels0jcE1eDVsMUqjEDS6mMwdQYxNU5eivizhDxuII7Ck-TqrNpnvYZfvpUQ";
    
    const questionsForCategory = supportCategories[category as keyof typeof supportCategories].questions;
    const formattedAnswers = questionsForCategory.map((question, index) => 
      `**${question}**\n${answers[index] || 'No answer provided'}`
    ).join('\n\n');

    const payload = {
      content: `**New ${category} Request**`,
      embeds: [
        {
          title: `Support Request - ${category}`,
          description: formattedAnswers,
          color: 0x00ffff,
          timestamp: new Date().toISOString(),
        },
      ],
    };

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      console.log("Support request sent to Discord successfully");
    } catch (error) {
      console.error("Failed to send to Discord:", error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleChatOpen = () => {
    setIsOpen(true);
    if (messages.length === 0) {
      const initialMessage: Message = {
        id: "1",
        content: "Hello! Welcome to Fatal Services support. Please select your support category:",
        isUser: false,
        timestamp: new Date(),
        hasDropdown: true,
        onCategorySelect: handleCategorySelect,
      };
      setMessages([initialMessage]);
    }
  };

  const handleCategorySelect = (category: string) => {
    setSession({
      category,
      answers: {},
      currentQuestionIndex: 0,
      isComplete: false
    });

    // Add user selection message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: category,
      isUser: true,
      timestamp: new Date(),
    };

    const firstQuestion = supportCategories[category as keyof typeof supportCategories].questions[0];
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      content: firstQuestion,
      isUser: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage, botMessage]);
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !session) return;

    setIsLoading(true);
    
    const userMessage: Message = {
      id: Date.now().toString(),
      content: newMessage,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    // Store the answer
    const updatedAnswers = { ...session.answers, [session.currentQuestionIndex]: newMessage };
    const nextQuestionIndex = session.currentQuestionIndex + 1;
    const questions = supportCategories[session.category as keyof typeof supportCategories].questions;

    if (nextQuestionIndex < questions.length) {
      // Ask next question
      const nextQuestion = questions[nextQuestionIndex];
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: nextQuestion,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
      setSession(prev => prev ? {
        ...prev,
        answers: updatedAnswers,
        currentQuestionIndex: nextQuestionIndex
      } : null);
    } else {
      // All questions answered, send to Discord
      await sendToDiscord(session.category, updatedAnswers);
      
      let finalMessage = "Thank you for contacting support! Your request has been submitted and our team will get back to you soon.";
      
      if (session.category === "Key Reset") {
        finalMessage = "Your key will be reset usually in the next 1 - 2 hours. Thank you for your patience!";
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: finalMessage,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
      setSession(prev => prev ? { ...prev, answers: updatedAnswers, isComplete: true } : null);
      
      toast({
        title: "Request submitted",
        description: "Our support team will respond shortly.",
      });
    }

    setNewMessage("");
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={handleChatOpen}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 z-40"
        size="icon"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-4 w-80 sm:w-96 h-[500px] z-50 shadow-xl bg-card/95 backdrop-blur-sm border-border/40">
          <CardHeader className="p-4 border-b border-border/20">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Support Chat
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0 flex flex-col h-full">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[350px]">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.isUser
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    {message.hasDropdown && message.onCategorySelect && (
                      <div className="mt-3">
                        <Select onValueChange={message.onCategorySelect}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Product Support">Product Support</SelectItem>
                            <SelectItem value="Purchase Support">Purchase Support</SelectItem>
                            <SelectItem value="Key Reset">Key Reset</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border/20">
              <div className="flex gap-2">
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder={session ? "Type your answer..." : "Select category first..."}
                  onKeyPress={handleKeyPress}
                  disabled={isLoading || !session || session.isComplete}
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={isLoading || !newMessage.trim() || !session || session.isComplete}
                  size="icon"
                  className="shrink-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};
