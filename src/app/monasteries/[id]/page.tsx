import Image from 'next/image';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent } from '@/components/ui/card';
import { PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { MountainSnow } from 'lucide-react';

// Array of monastery images - using reliable image URLs
const detailImages = [
  'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=1200',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200',
  'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=1200',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200',
  'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=1200',
  'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=1200',
  'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1200',
  'https://images.unsplash.com/photo-1528164344705-47542687000d?w=1200',
];

// Helper function to get random monastery image
const getRandomMonasteryImage = () => {
  return detailImages[Math.floor(Math.random() * detailImages.length)];
};

// This is dummy data. In a real app, you would fetch this from a database based on the ID.
const monasteriesData: { [key: string]: any } = {
  rumtek: {
    name: 'Rumtek Monastery',
    image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=1200&q=90',
    images: [
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=800&q=90',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=90',
      'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&q=90',
    ],
    dataAiHint: 'monastery landscape',
    history: 'Rumtek, also called the Dharmachakra Centre, is a gompa located in the Indian state of Sikkim near the capital Gangtok. It is a focal point for the sectarian tensions within the Karma Kagyu school of Tibetan Buddhism that characterize the Karmapa controversy.',
    significance: 'It is the seat-in-exile of the Gyalwang Karmapa, inaugurated in 1966. The monastery is one of the most significant in the Buddhist world, containing precious relics and artifacts.',
    rituals: 'Daily pujas, Mahakala dance during Losar (Tibetan New Year).',
    culture: 'The architecture is one of the finest examples of Tibetan monastic art. The monastery complex houses a school, a retreat center, and a monastic college.',
  },
  pemayangtse: {
    name: 'Pemayangtse Monastery',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=90',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=90',
      'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800&q=90',
      'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&q=90',
      'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=90',
      'https://images.unsplash.com/photo-1585435557343-3b092031d909?w=800&q=90',
    ],
    dataAiHint: 'ancient temple',
    history: 'Founded in 1705 by Lama Lhatsun Chempo, Pemayangtse Monastery is one of the oldest and premier monasteries of Sikkim. The name Pemayangtse means "Perfect Sublime Lotus".',
    significance: 'It was founded for "ta-tshang" or "pure monks" of pure Tibetan lineage, celibate and without any physical abnormality. This monastery is part of the Nyingma order of Tibetan Buddhism.',
    rituals: 'Cham dance festival held every year on the 28th and 29th day of the 12th lunar month of the Tibetan calendar.',
    culture: 'The monastery houses a seven-tiered wooden structure, depicting the heavenly palace of Guru Rinpoche, which is a masterpiece of craftsmanship.',
  },
   tashiding: {
    name: 'Tashiding Monastery',
    image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=1200&q=90',
    images: [
      'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&q=90',
      'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=90',
      'https://images.unsplash.com/photo-1528164344705-47542687000d?w=800&q=90',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=90',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=90',
    ],
    dataAiHint: 'hilltop monastery',
    history: 'Tashiding Monastery was built in 1641 by Ngadak Sempa Chempo Phunshok Rigzing. Legend says that Guru Padmasambhava shot an arrow into the air and chose the spot where it landed to meditate.',
    significance: 'It is considered the most sacred and holy monastery in Sikkim. The Bhumchu festival, where a sacred pot of water is opened, is a major pilgrimage event.',
    rituals: 'The Bhumchu festival, where the water level in a sacred pot predicts the future of Sikkim for the coming year.',
    culture: 'The monastery is set atop a hill between the Rathong Chu and the Rangeet River, offering breathtaking views of the sacred Mount Kanchenjunga.',
  },
  encheey: {
    name: 'Enchey Monastery',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=90',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=90',
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=800&q=90',
      'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&q=90',
      'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=90',
      'https://images.unsplash.com/photo-1585435557343-3b092031d909?w=800&q=90',
    ],
    dataAiHint: 'serene temple',
    history: 'Established in 1909, the present monastery was built in the likeness of a Chinese Pagoda. It belongs to the Nyingma order of Vajrayana Buddhism.',
    significance: 'It is believed to be blessed by Lama Druptob Karpo, a tantric master known for his power of flying. The monastery is believed to be protected by the spirits of Kanchenjunga and Yabdean.',
    rituals: 'The annual Chaam dance festival is celebrated on the 18th and 19th days of the 12th month of the lunar calendar.',
    culture: 'Located on a stunning ridge, Enchey Monastery, meaning "the solitary temple," offers spectacular views of Gangtok with Kanchenjunga in the backdrop.',
  },
};

// Generate static params for all monastery IDs
export async function generateStaticParams() {
  return Object.keys(monasteriesData).map((id) => ({
    id: id,
  }));
}

export default function MonasteryDetailPage({ params }: { params: { id: string } }) {
  const monastery = monasteriesData[params.id];

  if (!monastery) {
    return <div>Monastery not found</div>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="bg-secondary/70">
        <div className="container mx-auto flex items-center justify-between p-4">
            <Link href="/" className="flex items-center gap-2">
              <MountainSnow className="h-8 w-8 text-primary" />
              <span className="font-headline text-2xl font-bold text-primary">Sikkim Sanctuaries</span>
            </Link>
        </div>
      </header>
      
      <main className="flex-grow">
        <section className="relative h-96 w-full overflow-hidden">
          <Image
            src={monastery.image || 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=1200'}
            alt={`View of ${monastery.name}`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            data-ai-hint={monastery.dataAiHint}
            unoptimized
            style={{ objectFit: 'cover' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="container mx-auto p-4 md:p-8">
              <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary">{monastery.name}</h1>
            </div>
          </div>
        </section>

        <section className="container mx-auto py-12 px-4 md:px-8">
          {monastery.images && monastery.images.length > 0 && (
            <div className="mb-12">
              <h2 className="font-headline text-3xl font-bold text-primary mb-6">Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {monastery.images.map((img: string, index: number) => (
                  <div key={index} className="relative h-64 rounded-lg overflow-hidden">
                    <Image
                      src={img}
                      alt={`${monastery.name} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="font-headline text-3xl font-bold text-primary mb-4">History & Significance</h2>
              <div className="space-y-4 text-lg text-foreground/80">
                <p>{monastery.history}</p>
                <p>{monastery.significance}</p>
              </div>

              <h2 className="font-headline text-3xl font-bold text-primary mt-8 mb-4">Rituals & Culture</h2>
              <div className="space-y-4 text-lg text-foreground/80">
                <p>{monastery.rituals}</p>
                <p>{monastery.culture}</p>
              </div>
            </div>

            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-headline text-xl font-bold text-primary mb-4">Interactive 3D Model</h3>
                  <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">3D Model coming soon</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-headline text-xl font-bold text-primary mb-4">Sacred Chants</h3>
                   <Button className="w-full" size="lg">
                    <PlayCircle className="mr-2 h-5 w-5" /> Play Chanting Audio
                   </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
