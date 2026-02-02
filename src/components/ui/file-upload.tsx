'use client';

import React from "react"

import { useCallback, useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import clsx from 'clsx';

interface FileUploadProps {
    onFileSelect: (file: File) => void;
    disabled?: boolean;
}

export function FileUpload({ onFileSelect, disabled = false }: FileUploadProps) {
    const [isDragActive, setIsDragActive] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleDrag = useCallback(
        (e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            e.stopPropagation();
            if (!disabled) {
                setIsDragActive(e.type === 'dragenter' || e.type === 'dragover');
            }
        },
        [disabled],
    );

    const handleDrop = useCallback(
        (e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragActive(false);

            if (disabled) return;

            const files = e.dataTransfer.files;
            if (files?.[0]) {
                const file = files[0];
                if (file.type.startsWith('image/')) {
                    onFileSelect(file);
                } else {
                    alert('Please upload an image file');
                }
            }
        },
        [onFileSelect, disabled],
    );

    const handleChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const files = e.currentTarget.files;
            if (files?.[0]) {
                onFileSelect(files[0]);
            }
        },
        [onFileSelect],
    );

    return (
        <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={clsx(
                'relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 cursor-pointer',
                isDragActive
                    ? 'border-primary bg-primary/5 scale-105'
                    : 'border-border hover:border-primary/50 bg-card',
                disabled && 'opacity-50 cursor-not-allowed',
            )}
            onClick={() => !disabled && inputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
                    inputRef.current?.click();
                }
            }}
            aria-label="Upload image file"
        >
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleChange}
                disabled={disabled}
                className="hidden"
                aria-hidden="true"
            />

            <div className="flex flex-col items-center justify-center gap-3 pointer-events-none">
                <div className="p-3 bg-primary/10 rounded-lg">
                    <Upload className="w-6 h-6 text-primary" />
                </div>
                <div className="text-center">
                    <p className="font-semibold text-foreground">
                        Drag and drop your image here
                    </p>
                    <p className="text-sm text-muted-foreground">
                        or click to browse
                    </p>
                </div>
                <p className="text-xs text-muted-foreground">
                    PNG, JPG, GIF up to 10MB
                </p>
            </div>
        </div>
    );
}
