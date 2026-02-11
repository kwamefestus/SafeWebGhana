
"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, CheckCircle, Send } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      toast({
        title: "Message Sent!",
        description: "We'll get back to you within 24-48 hours.",
      });
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <header className="space-y-4 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-headline font-black text-primary">Get in Touch</h1>
        <p className="text-xl text-muted-foreground">
          Have questions about your digital safety or want to report a concern?
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <aside className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-2 rounded-full text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold">Email Us</h4>
                  <p className="text-sm text-muted-foreground">support@safewebghana.edu</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-2 rounded-full text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold">Call Center</h4>
                  <p className="text-sm text-muted-foreground">+233 (0) 50 123 4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-2 rounded-full text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold">Office</h4>
                  <p className="text-sm text-muted-foreground">
                    IT Department Building,<br />
                    University Campus, Accra
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="bg-secondary/10 p-6 rounded-xl border border-secondary/20">
            <h4 className="font-bold text-secondary flex items-center mb-2">
              <CheckCircle className="h-4 w-4 mr-2" />
              Privacy Assurance
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your reports are handled with 100% confidentiality. We do not store your personal data longer than necessary to resolve your inquiry.
            </p>
          </div>
        </aside>

        <div className="lg:col-span-2">
          {isSubmitted ? (
            <Card className="h-full flex flex-col items-center justify-center p-12 text-center space-y-4 border-secondary">
              <div className="bg-secondary/20 p-6 rounded-full text-secondary animate-bounce">
                <CheckCircle className="h-16 w-16" />
              </div>
              <h2 className="text-3xl font-bold text-secondary">Thank You!</h2>
              <p className="text-lg text-muted-foreground max-w-md mx-auto">
                Your message has been received. Our team will review your inquiry and reach out to you soon.
              </p>
              <Button variant="outline" onClick={() => setIsSubmitted(false)} className="mt-6">
                Send another message
              </Button>
            </Card>
          ) : (
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Send us a Message</CardTitle>
                <CardDescription>Fill out the form below and we'll respond as soon as possible.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="first-name">First Name</Label>
                      <Input id="first-name" placeholder="Kwame" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last-name">Last Name</Label>
                      <Input id="last-name" placeholder="Mensah" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">University Email</Label>
                    <Input id="email" type="email" placeholder="student@university.edu.gh" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="e.g. Reporting a Phishing Link" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">How can we help?</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Please provide as much detail as possible..." 
                      className="min-h-[150px]"
                      required 
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : (
                      <>
                        Send Message <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
