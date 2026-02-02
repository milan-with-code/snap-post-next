This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# SnapPost - AI Image Processing SaaS Frontend

A production-ready Next.js 16 + React 19 frontend for AI-powered image processing. Built with TypeScript, Tailwind CSS v4, and modern best practices.

## Features

- ✨ Drag-and-drop file upload with validation
- 🎨 Dark/light theme support
- 📱 Fully responsive design (mobile-first)
- ⚡ Real-time image preview
- 🔄 Loading states and animations
- 📊 Dashboard with filtering and gallery
- ♿ Accessibility-first components
- 🎯 Type-safe with TypeScript
- 🚀 Ready for Vercel deployment

## Pages

### Home Page (`/`)

- Hero section with value proposition
- Drag-and-drop upload zone
- Image preview and processing
- Download processed images
- Feature highlights

### Dashboard (`/dashboard`)

- Gallery of uploaded and processed images
- Filter by date (Today, This Week, This Month, All)
- Image preview with hover effects
- Download and delete functionality
- Pro upgrade section

## Components

- **Button.tsx** - Reusable button with variants (primary, secondary, outline) and states
- **ThemeToggle.tsx** - Dark/light mode toggle with localStorage persistence
- **FileUpload.tsx** - Drag-and-drop upload zone with validation
- **ImagePreview.tsx** - Preview original and processed images with download
- **Header.tsx** - Navigation header with theme toggle

## Tech Stack

- **Framework**: Next.js 16
- **React**: 19.2.3
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Utilities**: clsx, class-variance-authority
- **Language**: TypeScript 5

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run development server**

   ```bash
   npm run dev
   ```

3. **Open in browser**
   ```
   http://localhost:3000
   ```

## Backend Integration

The frontend expects a Node.js backend with this endpoint:

### `POST /api/images/process`

**Request:**

- Multipart form-data with "image" field
- Accepts: PNG, JPG, GIF
- Max size: 10MB

**Response:**

```json
{
  "message": "Processing complete",
  "url": "https://cdn.example.com/processed-image.jpg"
}
```

### Integration Steps

1. Update the API endpoint in `/app/page.tsx` (line ~50)

   ```typescript
   const response = await fetch("https://your-backend.com/api/images/process", {
     method: "POST",
     body: formData,
   });
   ```

2. Update the API endpoint in `/app/dashboard/page.tsx` (line ~48)

   ```typescript
   const response = await fetch("https://your-backend.com/api/images/process", {
     method: "POST",
     body: formData,
   });
   ```

3. For production, implement image storage:
   - **Vercel Blob** (recommended): Simple file storage
   - **AWS S3**: Scalable object storage
   - **Cloudinary**: Image optimization + CDN
   - **Firebase Storage**: Real-time capabilities

## Environment Variables

For production deployment:

```env
NEXT_PUBLIC_API_URL=https://your-backend.com
NEXT_PUBLIC_APP_NAME=SnapPost
```

## Customization

### Colors

Edit CSS variables in `app/globals.css`:

```css
:root {
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  /* ... more variables ... */
}
```

### Fonts

Fonts are configured via the `@theme` directive in `globals.css`. Defaults to Geist font family.

### Animations

The project uses `tw-animate-css` for animations. Additional custom animations can be added to `globals.css`.

## API Routes

### `/api/images/process` - Demo Route

The current implementation is a demo that echoes back the uploaded image. For production:

1. **Cloud Storage Upload**

   ```typescript
   // Upload to Vercel Blob
   const blob = await put(filename, file);

   // Upload to S3
   const url = await s3Client.upload({
     Bucket: "your-bucket",
     Key: filename,
     Body: file,
   });
   ```

2. **Image Processing**

   ```typescript
   // Call your AI processing service
   const response = await fetch("https://your-ai-service.com/process", {
     method: "POST",
     body: formData,
   });
   ```

3. **Return URLs**
   ```typescript
   return NextResponse.json({
     message: "Image processed successfully",
     url: processedImageUrl,
   });
   ```

## Performance Optimizations

- ✅ Image lazy loading
- ✅ Responsive images with srcset
- ✅ CSS-in-JS via Tailwind
- ✅ Zero-JavaScript image display
- ✅ Optimized animations
- ✅ Code splitting by route

## Accessibility

- ✅ Semantic HTML (`<main>`, `<header>`, `<section>`)
- ✅ ARIA labels and roles
- ✅ Keyboard navigation support
- ✅ Focus styles on interactive elements
- ✅ Alt text for all images
- ✅ Screen reader only text

## Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms

**Docker:**

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

**Netlify:**

```bash
npm run build
# Deploy the `.next` folder
```

## Error Handling

The frontend gracefully handles:

- Invalid file types
- File size limits
- Network errors
- Processing failures
- CORS issues

Errors are displayed in a user-friendly toast/alert format.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## License

MIT

## Support

For issues or questions:

1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review [Tailwind CSS v4 docs](https://tailwindcss.com/docs)
3. Visit [shadcn/ui](https://ui.shadcn.com) for component patterns
