'use client';

import { Download, X } from 'lucide-react';
import clsx from 'clsx';
import { Button } from './ui/button';

interface ImagePreviewProps {
    originalImage?: {
        file: File;
        preview: string;
    };
    processedImage?: {
        url: string;
        message: string;
    };
    isProcessing?: boolean;
    onClear?: () => void;
    onDownload?: (url: string, filename: string) => void;
}

export function ImagePreview({
    originalImage,
    processedImage,
    isProcessing = false,
    onClear,
    onDownload,
}: ImagePreviewProps) {
    if (!originalImage && !processedImage) {
        return null;
    }

    return (
        <div className="space-y-6">
            {/* Original Image */}
            {originalImage && (
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-foreground">
                            Original Image
                        </h3>
                        {onClear && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={onClear}
                                aria-label="Clear image"
                                className="w-8 h-8 p-0 flex items-center justify-center bg-transparent"
                            >
                                <X className="w-4 h-4" />
                            </Button>
                        )}
                    </div>
                    <div className="relative rounded-lg overflow-hidden bg-muted shadow-lg border border-border">
                        <img
                            src={originalImage.preview || "/placeholder.svg"}
                            alt="Original uploaded image"
                            className="w-full h-auto max-h-96 object-cover"
                        />
                        <div className="absolute top-2 right-2 bg-primary/90 text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                            {originalImage.file.name}
                        </div>
                    </div>
                </div>
            )}

            {/* Processed Image */}
            {processedImage && (
                <div className={clsx('space-y-3', isProcessing && 'opacity-50')}>
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-foreground">
                            Processed Image
                        </h3>
                        {onDownload && (
                            <Button
                                variant="default"
                                size="sm"
                                onClick={() => {
                                    const filename = `snappost-${Date.now()}.jpg`;
                                    onDownload(processedImage.url, filename);
                                }}
                                disabled={isProcessing}
                                className="flex items-center gap-2"
                            >
                                <Download className="w-4 h-4" />
                                Download
                            </Button>
                        )}
                    </div>
                    <div className="space-y-2">
                        <div className="relative rounded-lg overflow-hidden bg-muted shadow-lg border border-border animate-fade-in">
                            <img
                                src={processedImage.url || "/placeholder.svg"}
                                alt="Processed image"
                                className="w-full h-auto max-h-96 object-cover"
                            />
                        </div>
                        <p className="text-sm text-muted-foreground">
                            {processedImage.message}
                        </p>
                    </div>
                </div>
            )}

            {/* Processing State */}
            {isProcessing && (
                <div className="flex flex-col items-center justify-center py-8 gap-3">
                    <div className="inline-flex items-center gap-2">
                        <div className="w-3 h-3 bg-primary rounded-full animate-bounce" />
                        <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                        <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                    </div>
                    <p className="text-sm text-muted-foreground">Processing your image...</p>
                </div>
            )}
        </div>
    );
}
