
"use client"

import { useState, useEffect } from 'react';
import { Lightbulb } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const tips = [
  "Never share your Mobile Money (MoMo) PIN with anyone, even if they claim to be from the telecom company.",
  "Enable Two-Factor Authentication (2FA) on your student portal and social media accounts.",
  "Check the URL before logging into any university portal; phishing sites often use slight misspellings.",
  "Use a unique, strong password for every account. Consider using a password manager.",
  "Public Wi-Fi at campuses can be insecure. Avoid making financial transactions while connected.",
  "If an offer on WhatsApp sounds too good to be true, it's likely a scam.",
  "Regularly update your phone and laptop software to patch security vulnerabilities."
];

export function TipOfTheDay() {
  const [tip, setTip] = useState<string>("");

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * tips.length);
    setTip(tips[randomIndex]);
  }, []);

  if (!tip) return null;

  return (
    <Card className="bg-primary/5 border-primary/20 shadow-none overflow-hidden group hover:border-primary/40 transition-colors">
      <CardContent className="p-4 flex items-start space-x-4">
        <div className="bg-primary/10 p-2 rounded-full text-primary group-hover:scale-110 transition-transform">
          <Lightbulb className="h-5 w-5" />
        </div>
        <div>
          <h4 className="font-bold text-sm text-primary uppercase tracking-wider mb-1">Tip of the Day</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{tip}</p>
        </div>
      </CardContent>
    </Card>
  );
}
