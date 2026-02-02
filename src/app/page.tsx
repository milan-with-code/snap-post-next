'use client';

import { useState, useCallback } from 'react';
import { ImagePreview } from '@/components/ImagePreview';
import { Zap, CheckCircle } from 'lucide-react';
import { Header } from '@/components/header';
import { FileUpload } from '@/components/ui/file-upload';
import { Button } from '@/components/ui/button';

interface UploadedImage {
  file: File;
  preview: string;
}

interface ProcessedImage {
  url: string;
  message: string;
}

export default function Home() {
  const [originalImage, setOriginalImage] = useState<UploadedImage | null>(null);
  const [processedImage, setProcessedImage] = useState<ProcessedImage | null>(
    null,
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const preview = e.target?.result as string;
      setOriginalImage({ file, preview });
      setProcessedImage(null);
      setError(null);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleProcessImage = async () => {
    if (!originalImage) return;

    setIsProcessing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', originalImage.file);

      const response = await fetch('/api/images/process', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to process image');
      }

      const data = await response.json();
      setProcessedImage({
        url: data.url,
        message: data.message,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'An error occurred while processing',
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = async (url: string, filename: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    } catch (err) {
      setError('Failed to download image');
    }
  };

  const handleClear = () => {
    setOriginalImage(null);
    setProcessedImage(null);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-card">
      <Header />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left side - Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">
                  AI-Powered Processing
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                Transform Your Screenshots with AI
              </h1>

              <p className="text-lg text-muted-foreground">
                Upload your screenshots and let our AI enhance, optimize, and
                process them automatically. Perfect for developers, designers,
                and content creators.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">
                    One-Click Processing
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Upload and process in seconds
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">
                    High Quality Output
                  </p>
                  <p className="text-sm text-muted-foreground">
                    AI-enhanced results every time
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-foreground">
                    Batch Processing
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Process multiple images at once
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Upload Area */}
          <div className="space-y-6">
            {!originalImage && !processedImage ? (
              <div className="sticky top-24">
                <FileUpload
                  onFileSelect={handleFileSelect}
                  disabled={isProcessing}
                />
              </div>
            ) : (
              <div className="sticky top-24 space-y-6">
                <ImagePreview
                  originalImage={originalImage || undefined}
                  processedImage={processedImage || undefined}
                  isProcessing={isProcessing}
                  onClear={handleClear}
                  onDownload={handleDownload}
                />

                {originalImage && !processedImage && (
                  <Button
                    variant="default"
                    size="lg"
                    onClick={handleProcessImage}
                    disabled={isProcessing}
                    className="w-full"
                  >
                    {isProcessing ? 'Processing...' : 'Process Image'}
                  </Button>
                )}

                {!processedImage && (
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = 'image/*';
                      input.onchange = (e) => {
                        const file = (e.target as HTMLInputElement).files?.[0];
                        if (file) handleFileSelect(file);
                      };
                      input.click();
                    }}
                    className="w-full"
                  >
                    Upload Different Image
                  </Button>
                )}
              </div>
            )}

            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                <p className="text-sm font-medium text-destructive">{error}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Fast Processing',
              description: 'Get results in seconds, not minutes',
              icon: '⚡',
            },
            {
              title: 'No Sign Up Required',
              description: 'Start processing immediately',
              icon: '🚀',
            },
            {
              title: 'High Privacy',
              description: 'Your images are processed securely',
              icon: '🔒',
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="rounded-xl bg-card border border-border p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
