
"use client"

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { 
  Accordion, 
  AccordionItem, 
  AccordionTrigger, 
  AccordionContent 
} from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { ShieldCheck, Video, Info } from 'lucide-react';

export default function Privacy() {
  const checklistItems = [
    "I have enabled 'Private' profile on my main social accounts.",
    "I review my friend requests and only accept people I know.",
    "I have checked my 'Tagged' post settings.",
    "I don't share my location in real-time.",
    "I use different passwords for Facebook, Instagram, and LinkedIn.",
    "I have enabled Login Alerts to see when someone else tries to log in."
  ];

  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      <header className="space-y-4 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-headline font-black text-primary">Social Media &amp; Privacy</h1>
        <p className="text-xl text-muted-foreground">
          What you share today stays online forever. Learn how to manage your digital footprint.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center space-x-2">
              <Video className="h-6 w-6 text-primary" />
              <span>Watch &amp; Learn</span>
            </h2>
            <div className="aspect-video rounded-xl overflow-hidden shadow-lg border bg-black">
              <video 
                autoPlay 
                muted 
                loop 
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
                Your browser does not support the video element.
              </video>
            </div>
            <p className="text-xs text-muted-foreground italic text-center mt-2">
              Quick Tip: Visual guide to securing your online presence.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center space-x-2">
              <Info className="h-6 w-6 text-primary" />
              <span>Common Privacy FAQs</span>
            </h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Is it safe to post my location on campus?</AccordionTrigger>
                <AccordionContent>
                  It's better to wait until you have left a location before posting about it. Real-time location sharing can make you a target for physical theft or unwanted stalking.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>How do I handle cyberbullying?</AccordionTrigger>
                <AccordionContent>
                  Don't retaliate. Screenshot the evidence, block the user, and report the behavior to the platform. If it's severe, report it to the University Dean of Students or Campus Security.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Should I share my phone number on my profile?</AccordionTrigger>
                <AccordionContent>
                  No. Attackers can use your phone number to find other accounts, initiate MoMo scams, or attempt SIM-swap attacks. Keep it private.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        <div className="space-y-8">
          <Card className="border-secondary/20 h-fit">
            <CardHeader className="bg-secondary/5 border-b">
              <CardTitle className="flex items-center space-x-2 text-secondary">
                <ShieldCheck className="h-6 w-6" />
                <span>Privacy Audit Checklist</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <p className="text-sm text-muted-foreground">
                Take 5 minutes to go through this list for your most used social apps.
              </p>
              <div className="space-y-4">
                {checklistItems.map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <Checkbox id={`check-${idx}`} className="mt-1" />
                    <label htmlFor={`check-${idx}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer">
                      {item}
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4">The "Oversharing" Test</h3>
              <p className="text-sm opacity-90 leading-relaxed">
                Before you post, ask yourself: 
                <br /><br />
                "Would I be comfortable with my Grandma, my future Employer, or a complete stranger in Accra seeing this?"
                <br /><br />
                If the answer is no, it's best to keep it offline.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
