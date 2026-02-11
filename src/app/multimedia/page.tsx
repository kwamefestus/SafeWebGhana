
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Music, Video, Image as ImageIcon, Info } from 'lucide-react';

export default function Multimedia() {
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith('gallery') || img.id === 'privacy-settings');

  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      <header className="space-y-4 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-headline font-black text-primary">Multimedia Gallery</h1>
        <p className="text-xl text-muted-foreground">
          Visual and auditory resources to reinforce your digital safety knowledge.
        </p>
      </header>

      {/* Safety Video Section */}
      <section className="space-y-8">
        <div className="flex items-center space-x-2">
          <Video className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold">Safety Demonstration Video</h2>
        </div>
        <Card className="overflow-hidden shadow-lg border">
          <div className="aspect-video bg-black relative">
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
          <CardContent className="p-4 bg-muted/30 border-t flex items-start space-x-3">
            <Info className="h-5 w-5 text-primary mt-0.5" />
            <div className="text-xs text-muted-foreground space-y-1">
              <p className="font-semibold text-foreground">Active Learning Resource</p>
              <p>This demonstration highlights critical security checkpoints when navigating student portals. Stay alert and stay safe.</p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Local Audio Section */}
      <section className="space-y-8">
        <div className="flex items-center space-x-2">
          <Music className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold">Audio Reminder</h2>
        </div>
        <div className="bg-card p-6 rounded-xl border flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="bg-primary/10 p-4 rounded-full text-primary">
            <Music className="h-8 w-8" />
          </div>
          <div className="flex-1 space-y-2">
            <h4 className="font-bold text-lg">Internet Safety Mini-Podcast</h4>
            <p className="text-sm text-muted-foreground">
              Listen to a quick 2-minute recap of our top 5 safety tips for the semester.
            </p>
            <audio controls className="w-full mt-4">
              <source src="/assets/media/safety-reminder.mp3" type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-2">
              Note: Ensure <strong>safety-reminder.mp3</strong> is in <code>/public/assets/media/</code>.
            </p>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="space-y-8">
        <div className="flex items-center space-x-2">
          <ImageIcon className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold">Educational Infographics</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img) => (
            <Card key={img.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-square relative overflow-hidden">
                <Image 
                  src={img.imageUrl} 
                  alt={img.description} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <CardContent className="p-3 text-sm font-medium border-t">
                {img.description}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
