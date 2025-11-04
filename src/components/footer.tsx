import Link from 'next/link';
import { MountainSnow } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-secondary/70 text-secondary-foreground py-8 px-4">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                <div>
                    <Link href="/" className="flex items-center justify-center md:justify-start gap-2 mb-4">
                        <MountainSnow className="h-8 w-8 text-primary" />
                        <span className="font-headline text-2xl font-bold text-primary">Sikkim Sanctuaries</span>
                    </Link>
                    <p className="text-sm">
                        Preserving the spiritual heritage of Sikkim's mystical monasteries.
                    </p>
                </div>
                <div>
                    <h3 className="font-headline font-bold text-lg mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Cultural Importance</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-headline font-bold text-lg mb-4">Contribute</h3>
                    <ul className="space-y-2">
                         <li>
                            <Link href="/add-monastery" className="hover:text-primary transition-colors">
                                Contribute a Monastery
                            </Link>
                        </li>
                        <li className="text-sm">Powered by Firebase</li>
                    </ul>
                </div>
            </div>
            <div className="text-center mt-8 border-t pt-4 text-sm text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} Sikkim Sanctuaries. All Rights Reserved.</p>
            </div>
        </footer>
    );
}
