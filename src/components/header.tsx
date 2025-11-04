import Link from "next/link";
import { Button } from "./ui/button";
import { MountainSnow } from "lucide-react";

export function Header() {
    return (
        <header className="absolute top-0 left-0 right-0 z-30 bg-transparent text-white">
            <div className="container mx-auto flex items-center justify-between p-4">
                <Link href="/" className="flex items-center gap-2">
                    <MountainSnow className="h-8 w-8 text-accent" />
                    <span className="font-headline text-2xl font-bold text-glow">Sikkim Sanctuaries</span>
                </Link>
                <nav className="hidden md:flex items-center gap-4">
                    <Link href="#monasteries" className="hover:text-accent transition-colors">Explore</Link>
                    <Link href="/add-monastery" className="hover:text-accent transition-colors">Contribute</Link>
                    <Link href="#" className="hover:text-accent transition-colors">About</Link>
                    <Link href="#" className="hover:text-accent transition-colors">Contact</Link>
                </nav>
                <Link href="/add-monastery">
                    <Button variant="outline" className="hidden md:flex border-accent text-accent hover:bg-accent hover:text-accent-foreground">Add Monastery</Button>
                </Link>
            </div>
        </header>
    )
}
