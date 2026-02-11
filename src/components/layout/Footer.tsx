
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-card mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold font-headline text-primary">SafeWeb Ghana</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Empowering university students in Ghana with the knowledge to navigate the digital world safely and smartly.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link href="/basics" className="hover:text-primary">Internet Basics</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact Info</h4>
            <p className="text-sm text-muted-foreground">
              IT245 Project: Foundations of Multimedia and Web Design<br />
              University Student Initiative<br />
              Accra, Ghana
            </p>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t text-center text-xs text-muted-foreground">
          <p>&copy; {year} SafeWeb Ghana. All rights reserved. Designed for IT245 Academic Purposes.</p>
        </div>
      </div>
    </footer>
  );
}
