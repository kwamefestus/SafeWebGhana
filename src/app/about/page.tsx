
import { Card, CardContent } from '@/components/ui/card';
import { Target, Users, BookOpen, Map } from 'lucide-react';

export default function About() {
  const objectives = [
    {
      title: 'Education',
      desc: 'To simplify complex cybersecurity concepts into actionable tips for students.',
      icon: BookOpen
    },
    {
      title: 'Empowerment',
      desc: 'To provide students with the tools needed to protect their digital identity.',
      icon: Target
    },
    {
      title: 'Community',
      desc: 'To foster a culture of digital responsibility within Ghanaian campuses.',
      icon: Users
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      <section className="max-w-3xl space-y-6">
        <h1 className="text-4xl font-headline font-black text-primary">About SafeWeb Ghana</h1>
        <p className="text-xl text-muted-foreground">
          SafeWeb Ghana is an educational initiative designed specifically for the university community. 
          As students increasingly rely on digital platforms for academics, finance, and social life, 
          the risks of cyber threats like phishing, identity theft, and MoMo scams have grown.
        </p>
        <p className="text-lg">
          This platform was created as an individual project for <strong>IT245 Foundations of Multimedia and Web Design</strong>. 
          Our mission is to bridge the knowledge gap and ensure that every student can navigate the 
          internet safely without falling prey to common digital traps.
        </p>
      </section>

      <section className="space-y-8">
        <h2 className="text-3xl font-bold">Our Core Objectives</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {objectives.map((obj) => (
            <Card key={obj.title}>
              <CardContent className="pt-6 text-center space-y-4">
                <div className="inline-flex p-3 bg-primary/10 rounded-full text-primary">
                  <obj.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold">{obj.title}</h3>
                <p className="text-muted-foreground">{obj.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-card rounded-xl p-8 border shadow-sm space-y-6">
        <div className="flex items-center space-x-3 mb-4">
          <Map className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold">Site Map</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-4">
          <ul className="space-y-2 list-disc list-inside text-muted-foreground">
            <li className="font-bold text-foreground">Core Pages</li>
            <li>Home (Introduction & Daily Tips)</li>
            <li>About (Site Mission & Site Map)</li>
            <li>Internet Basics (Passwords & 2FA)</li>
          </ul>
          <ul className="space-y-2 list-disc list-inside text-muted-foreground">
            <li className="font-bold text-foreground">Guides & Media</li>
            <li>Social Privacy (Checks & FAQ)</li>
            <li>Multimedia Gallery (Audio & Video)</li>
            <li>Contact (Support & Inquiries)</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
