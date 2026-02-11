
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ShieldAlert, Key, DownloadCloud, MousePointerClick } from 'lucide-react';

export default function Basics() {
  const passwordImg = PlaceHolderImages.find(img => img.id === 'password-security');
  const phishingImg = PlaceHolderImages.find(img => img.id === 'phishing-alert');

  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      <header className="space-y-4 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-headline font-black text-primary">Internet Safety Basics</h1>
        <p className="text-xl text-muted-foreground">
          The foundation of a secure online life starts with these essential habits.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <section className="space-y-8">
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-2 rounded-lg text-primary">
                <Key className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Strong Passwords & 2FA</h3>
                <p className="text-muted-foreground">
                  A strong password should be at least 12 characters long, including symbols, numbers, and both uppercase and lowercase letters. 
                  Always enable Two-Factor Authentication (2FA) on your student portal and bank apps. This adds a second layer of security 
                  beyond just your password.
                </p>
              </div>
            </div>

            {passwordImg?.imageUrl && (
              <figure className="relative rounded-xl overflow-hidden border shadow-sm mt-4">
                <Image 
                  src={passwordImg.imageUrl} 
                  alt={passwordImg.description || 'Password Security'}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover"
                />
                <figcaption className="bg-card p-3 text-sm text-center border-t text-muted-foreground italic">
                  Fig 1: Using multi-character passwords significantly reduces the risk of brute-force attacks.
                </figcaption>
              </figure>
            )}
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-red-500/10 p-2 rounded-lg text-red-500">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Identifying Phishing</h3>
                <p className="text-muted-foreground">
                  Phishing is a method where attackers send deceptive emails or messages to steal your credentials. 
                  In Ghana, watch out for messages regarding MoMo account "upgrades" or university portal "reset" links that don't come from official domains.
                </p>
              </div>
            </div>

            {phishingImg?.imageUrl && (
              <figure className="relative rounded-xl overflow-hidden border shadow-sm mt-4">
                <Image 
                  src={phishingImg.imageUrl} 
                  alt={phishingImg.description || 'Phishing Alert'}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover"
                />
                <figcaption className="bg-card p-3 text-sm text-center border-t text-muted-foreground italic">
                  Fig 2: A typical phishing attempt often includes urgent language and suspicious sender addresses.
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        <aside className="space-y-6 lg:sticky lg:top-24">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <DownloadCloud className="h-5 w-5 text-secondary" />
                <span>Safe Downloads</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Only download academic materials from trusted sources like your university's LMS (e.g., Sakai, Canvas) or reputable journals.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  <span>Avoid "Cracked" software sites</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  <span>Scan all downloads with antivirus</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  <span>Be wary of .exe and .zip files from strangers</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MousePointerClick className="h-5 w-5 text-primary" />
                <span>Quick Tip: URL Check</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground italic">
                "Hover before you click. Check if the link matches where it says it's going. 
                HTTPS is better, but it doesn't always mean a site is safe!"
              </p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
