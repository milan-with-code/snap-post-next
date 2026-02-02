'use client';

import Link from 'next/link';
import { Camera } from 'lucide-react';
import { Button } from './ui/button';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
    return (
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                        <div className="p-2 bg-primary rounded-lg">
                            <Camera className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <span className="text-foreground">SnapPost</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-1">
                        <Button variant="outline" size="sm" asChild>
                            <Link href="/">Home</Link>
                        </Button>
                        <Button variant="outline" size="sm" asChild>
                            <Link href="/dashboard">Dashboard</Link>
                        </Button>
                    </nav>

                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
