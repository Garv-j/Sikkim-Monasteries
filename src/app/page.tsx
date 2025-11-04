import Image from 'next/image';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, CircleDot, Cog, Flower2 } from 'lucide-react';
import Link from 'next/link';

// Array of beautiful monastery images from Unsplash
const monasteryImages = [
  'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=600&h=400&fit=crop&q=90',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&q=90',
  'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=600&h=400&fit=crop&q=90',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop&q=90',
  'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=600&h=400&fit=crop&q=90',
  'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600&h=400&fit=crop&q=90',
  'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=600&h=400&fit=crop&q=90',
  'https://images.unsplash.com/photo-1528164344705-47542687000d?w=600&h=400&fit=crop&q=90',
  'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&h=400&fit=crop&q=90',
  'https://images.unsplash.com/photo-1585435557343-3b092031d909?w=600&h=400&fit=crop&q=90',
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&h=400&fit=crop&q=90',
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&h=400&fit=crop&q=90',
];

const heroImages = [
  'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=1920&h=1080&fit=crop&q=90',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop&q=90',
  'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=1920&h=1080&fit=crop&q=90',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop&q=90',
  'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=1920&h=1080&fit=crop&q=90',
  'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1920&h=1080&fit=crop&q=90',
];

// Helper function to get random monastery image
const getRandomMonasteryImage = (width: number, height: number) => {
  const images = width > 1000 
    ? heroImages 
    : monasteryImages;
  return images[Math.floor(Math.random() * images.length)];
};

// Dummy data for now
const monasteries = [
  {
    id: 'rumtek',
    name: 'Rumtek Monastery',
    description: 'A vibrant, sprawling complex, the seat of the Karmapa Lama.',
    image: getRandomMonasteryImage(600, 400),
    dataAiHint: 'monastery landscape'
  },
  {
    id: 'pemayangtse',
    name: 'Pemayangtse Monastery',
    description: 'One of the oldest and most important monasteries in Sikkim.',
    image: getRandomMonasteryImage(600, 400),
    dataAiHint: 'ancient temple'
  },
  {
    id: 'tashiding',
    name: 'Tashiding Monastery',
    description: 'Perched on a heart-shaped hill, offering panoramic views.',
    image: getRandomMonasteryImage(600, 400),
    dataAiHint: 'hilltop monastery'
  },
  {
    id: 'encheey',
    name: 'Enchey Monastery',
    description: 'Known for its beautiful architecture and serene atmosphere.',
    image: getRandomMonasteryImage(600, 400),
    dataAiHint: 'serene temple'
  },
];

const historyEvents = [
    { year: "8th Century", event: "Guru Padmasambhava, the second Buddha, visits Sikkim, consecrating the land and leaving spiritual treasures." },
    { year: "1642", event: "The Namgyal dynasty is established, with Phuntsog Namgyal as the first Chogyal (king) of Sikkim." },
    { year: "1705", event: "The Pemayangtse Monastery, one of the oldest, is constructed, becoming a center for Nyingma school of Tibetan Buddhism." },
    { year: "1890", event: "Sikkim becomes a British protectorate, influencing its trade and politics but preserving its spiritual heritage." },
    { year: "1975", event: "Sikkim merges with India as its 22nd state, beginning a new chapter in its long and storied history." },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <MonasteryGridSection />
        <HistoryLogSection />
      </main>
      <Footer />
    </div>
  );
}

function HeroSection() {
    return (
        <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center text-center text-white">
            <div className="absolute inset-0 bg-black/50 z-10" />
            <Image
                src={getRandomMonasteryImage(1920, 1080)}
                alt="Mystical monastery on a mountain in Sikkim"
                fill
                priority
                className="object-cover"
                data-ai-hint="monastery mountain"
            />
            <div className="relative z-20 flex flex-col items-center p-4">
                <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold text-glow">
                    Explore the Mystical Monasteries of Sikkim
                </h1>
                <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-200">
                    Welcome to our captivating website showcasing enchanting 3D models of the renowned monasteries of Sikkim.
                </p>
                <a href="#monasteries">
                    <Button size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 text-lg font-semibold py-6 px-10 rounded-full button-glow">
                        Search Monasteries
                    </Button>
                </a>
            </div>
        </section>
    );
}

function MonasteryGridSection() {
    return (
        <section id="monasteries" className="py-20 px-4 md:px-8 bg-background">
            <div className="container mx-auto">
                <div className="text-center mb-12">
                    <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">Discover the Sanctuaries</h2>
                    <p className="mt-2 text-lg text-muted-foreground">Search by name or filter by region to find your spiritual destination.</p>
                </div>

                <div className="max-w-4xl mx-auto mb-12">
                    <div className="relative">
                        <Input placeholder="Type a monastery name..." className="w-full p-6 text-lg border-2" />
                        <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="flex justify-center gap-2 mt-4 flex-wrap">
                        {['North', 'South', 'East', 'West'].map(region => (
                            <Button key={region} variant="outline" className="rounded-full">
                                {region} Sikkim
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {monasteries.map(monastery => (
                        <Link href={`/monasteries/${monastery.id}`} key={monastery.id}>
                            <Card className="overflow-hidden group transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 hover:shadow-accent/20 border-2 border-transparent hover:border-accent bg-card">
                                <CardHeader className="p-0">
                                    <div className="relative h-56 w-full">
                                        <Image
                                            src={monastery.image}
                                            alt={monastery.name}
                                            width={600}
                                            height={400}
                                            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                                            data-ai-hint={monastery.dataAiHint}
                                        />
                                    </div>
                                </CardHeader>
                                <CardContent className="p-4">
                                    <CardTitle className="font-headline text-xl text-primary">{monastery.name}</CardTitle>
                                    <CardDescription className="mt-2 text-muted-foreground">{monastery.description}</CardDescription>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

function HistoryLogSection() {
    const symbols = [
        { icon: CircleDot, style: { left: '10%', animationDuration: '35s' } },
        { icon: Cog, style: { left: '80%', animationDuration: '40s', animationDelay: '5s' } },
        { icon: Flower2, style: { left: '40%', animationDuration: '30s', animationDelay: '10s' } },
        { icon: CircleDot, style: { left: '60%', animationDuration: '45s', animationDelay: '2s' } },
    ];
    return (
        <section className="py-20 px-4 md:px-8 bg-secondary/50 relative overflow-hidden">
             <div className="absolute inset-0 top-0 h-full w-full">
                {symbols.map((s, i) => (
                    <s.icon key={i} className="symbol text-primary/10 h-16 w-16" style={s.style} />
                ))}
            </div>
             <div className="container mx-auto relative">
                 <div className="text-center mb-12">
                    <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">A Journey Through Time</h2>
                    <p className="mt-2 text-lg text-muted-foreground">The sacred history of Sikkim, inscribed in the scrolls of time.</p>
                </div>
                <div className="relative max-w-3xl mx-auto">
                     <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-accent/0 via-accent/50 to-accent/0" />
                     {historyEvents.map((item, index) => (
                        <div key={index} className="relative pl-8 md:pl-0 my-10 flex items-center">
                            <div className={`flex ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} w-full items-center`}>
                                <div className="hidden md:flex flex-col items-center justify-center w-32">
                                    <div className="p-2 bg-accent rounded-full text-accent-foreground font-bold font-headline">{item.year}</div>
                                </div>
                                <div className="md:hidden absolute -left-1.5 top-1/2 -translate-y-1/2 w-20 text-right">
                                     <div className="p-1 text-sm bg-accent rounded-full text-accent-foreground font-bold font-headline inline-block">{item.year}</div>
                                </div>
                                <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-accent border-2 border-background ring-4 ring-accent/50" />
                                <Card className="w-full md:w-[calc(100%-8rem)] p-4 shadow-lg bg-card">
                                    <p className="font-body">{item.event}</p>
                                </Card>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
