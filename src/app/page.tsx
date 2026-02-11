import Image from 'next/image';
import Link from 'next/link';
import { ShieldAlert, Share2, PlayCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { TipOfTheDay } from '@/components/sections/TipOfTheDay';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  const categories = [
    {
      title: 'Safety Basics',
      desc: 'Master the core principles of online protection.',
      icon: ShieldAlert,
      href: '/basics',
      color: 'text-primary'
    },
    {
      title: 'Social Privacy',
      desc: 'Secure your social media and personal data.',
      icon: Share2,
      href: '/privacy',
      color: 'text-secondary'
    },
    {
      title: 'Multimedia Gallery',
      desc: 'Watch and listen to safety demonstrations.',
      icon: PlayCircle,
      href: '/multimedia',
      color: 'text-blue-600'
    }
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {heroImage?.imageUrl && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description || 'SafeWeb Ghana Hero'}
              fill
              className="object-cover opacity-20"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10 space-y-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-headline font-black text-primary leading-tight">
              Navigate the Digital World <span className="text-secondary">With Confidence</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mt-4">
              Providing university students in Ghana with essential tools and knowledge for a smarter, safer internet experience.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Button size="lg" asChild>
                <Link href="/basics">Start Learning <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/contact">Get Support</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Tips */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-3xl font-bold">Explore Our Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {categories.map((cat) => (
                <Card key={cat.href} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <cat.icon className={`h-10 w-10 ${cat.color} mb-2`} />
                    <CardTitle>{cat.title}</CardTitle>
                    <CardDescription>{cat.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="link" className="p-0 text-primary" asChild>
                      <Link href={cat.href}>Read Guide &rarr;</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Stay Updated</h2>
            <TipOfTheDay />
            <Card className="bg-secondary/10 border-secondary/20 shadow-none">
              <CardHeader>
                <CardTitle className="text-lg">Need Help?</CardTitle>
                <CardDescription>
                  Encountered a suspicious link or need to report cyberbullying? Reach out to us.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/contact">Contact Team</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
