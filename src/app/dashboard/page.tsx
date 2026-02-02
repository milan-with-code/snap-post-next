'use client';

import { useState, useCallback, useEffect } from 'react';
import { Plus, Calendar, Filter } from 'lucide-react';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { FileUpload } from '@/components/ui/file-upload';

interface GalleryImage {
    id: string;
    name: string;
    originalUrl: string;
    processedUrl: string;
    uploadedAt: string;
    size: number;
}

export default function Dashboard() {
    const [images, setImages] = useState<GalleryImage[]>([]);
    const [filter, setFilter] = useState<'all' | 'today' | 'week' | 'month'>(
        'all',
    );
    const [isLoading, setIsLoading] = useState(false);
    const [showUpload, setShowUpload] = useState(false);

    // Load images from localStorage (demo mode)
    useEffect(() => {
        const stored = localStorage.getItem('snappost-gallery');
        if (stored) {
            try {
                setImages(JSON.parse(stored));
            } catch {
                // Ignore parse errors
            }
        }
    }, []);

    const handleFileSelect = useCallback(
        async (file: File) => {
            setIsLoading(true);

            try {
                const formData = new FormData();
                formData.append('image', file);

                const response = await fetch('/api/images/process', {
                    method: 'POST',
                    body: formData,
                });

                if (!response.ok) {
                    throw new Error('Failed to process image');
                }

                const data = await response.json();

                // Create gallery entry
                const newImage: GalleryImage = {
                    id: Date.now().toString(),
                    name: file.name,
                    originalUrl: URL.createObjectURL(file),
                    processedUrl: data.url,
                    uploadedAt: new Date().toISOString(),
                    size: file.size,
                };

                const updated = [newImage, ...images];
                setImages(updated);
                localStorage.setItem('snappost-gallery', JSON.stringify(updated));
                setShowUpload(false);
            } catch {
                // Handle error
            } finally {
                setIsLoading(false);
            }
        },
        [images],
    );

    const handleDelete = (id: string) => {
        const updated = images.filter((img) => img.id !== id);
        setImages(updated);
        localStorage.setItem('snappost-gallery', JSON.stringify(updated));
    };

    const filteredImages = images.filter((img) => {
        const uploadDate = new Date(img.uploadedAt);
        const now = new Date();
        const daysDiff = (now.getTime() - uploadDate.getTime()) / (1000 * 60 * 60 * 24);

        switch (filter) {
            case 'today':
                return daysDiff < 1;
            case 'week':
                return daysDiff < 7;
            case 'month':
                return daysDiff < 30;
            default:
                return true;
        }
    });

    return (
        <main className="min-h-screen bg-gradient-to-br from-background to-card">
            <Header />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                            Dashboard
                        </h1>
                        <p className="text-muted-foreground">
                            Manage your processed images
                        </p>
                    </div>

                    <Button
                        variant="default"
                        size="lg"
                        onClick={() => setShowUpload(!showUpload)}
                        className="flex items-center gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        Upload New
                    </Button>
                </div>

                {/* Upload Section */}
                {showUpload && (
                    <div className="mb-8 p-6 bg-card border border-border rounded-xl">
                        <h2 className="text-lg font-semibold text-foreground mb-4">
                            Upload & Process Image
                        </h2>
                        <FileUpload
                            onFileSelect={handleFileSelect}
                            disabled={isLoading}
                        />
                    </div>
                )}

                {/* Filter */}
                <div className="mb-6 flex flex-wrap gap-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2 w-full">
                        <Filter className="w-4 h-4" />
                        Filter by date:
                    </div>
                    {(['all', 'today', 'week', 'month'] as const).map((f) => (
                        <Button
                            key={f}
                            variant={filter === f ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setFilter(f)}
                        >
                            {f.charAt(0).toUpperCase() + f.slice(1)}
                        </Button>
                    ))}
                </div>

                {/* Gallery Grid */}
                {filteredImages.length === 0 ? (
                    <div className="text-center py-12">
                        <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                            No images found
                        </h3>
                        <p className="text-muted-foreground mb-4">
                            Upload an image to get started
                        </p>
                        <Button
                            variant="default"
                            onClick={() => setShowUpload(true)}
                        >
                            Upload Image
                        </Button>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredImages.map((img) => (
                            <div
                                key={img.id}
                                className="rounded-xl bg-card border border-border overflow-hidden hover:shadow-lg transition-shadow group"
                            >
                                {/* Image Container */}
                                <div className="relative aspect-square bg-muted overflow-hidden">
                                    <img
                                        src={img.processedUrl || "/placeholder.svg"}
                                        alt={img.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                </div>

                                {/* Info */}
                                <div className="p-4 space-y-3">
                                    <div>
                                        <p className="font-medium text-foreground truncate">
                                            {img.name}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {(img.size / 1024).toFixed(1)} KB
                                        </p>
                                    </div>

                                    <p className="text-xs text-muted-foreground">
                                        {new Date(img.uploadedAt).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </p>

                                    <div className="flex gap-2 pt-2">
                                        <Button
                                            variant="secondary"
                                            size="sm"
                                            onClick={() => {
                                                const a = document.createElement('a');
                                                a.href = img.processedUrl;
                                                a.download = img.name;
                                                a.click();
                                            }}
                                            className="flex-1"
                                        >
                                            Download
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDelete(img.id)}
                                            className="flex-1"
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pro Features Section */}
                <div className="mt-16 p-8 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl">
                    <div className="space-y-3">
                        <h3 className="text-xl font-bold text-foreground">
                            Upgrade to Pro
                        </h3>
                        <p className="text-muted-foreground">
                            Unlock unlimited uploads, batch processing, and advanced editing
                            features.
                        </p>
                        <Button variant="default">
                            View Pro Plans
                        </Button>
                    </div>
                </div>
            </div>
        </main>
    );
}
