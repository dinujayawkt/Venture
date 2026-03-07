# Wild Nature - Tourism Website

A modern, responsive tourism website built with Next.js and Tailwind CSS. This project showcases travel destinations, tour packages, and provides an immersive user experience for potential travelers.

## 🚀 Features

- **Homepage**: Hero section with tourism banner, featured destinations, tour packages, testimonials, and call-to-action
- **Destinations Page**: Browse popular travel destinations with detailed information
- **Tour Packages Page**: Display available tour packages with pricing and filtering options
- **Tour Package Details**: Detailed view of individual tour packages with galleries and booking information
- **Contact Page**: Contact form, business information, and map integration
- **Responsive Design**: Fully responsive layout that works on mobile, tablet, and desktop
- **Modern UI/UX**: Clean design with smooth animations and transitions
- **Navigation**: Intuitive navigation bar with mobile menu support

## 🛠️ Technologies Used

- **Next.js 16** - React framework for production
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful and consistent icons
- **React Hooks** - Modern React state management

## 📁 Project Structure

```
my-app/
├── app/
│   ├── components/          # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── FeaturedDestinations.jsx
│   │   ├── TourPackages.jsx
│   │   ├── Testimonials.jsx
│   │   ├── CallToAction.jsx
│   │   └── Footer.jsx
│   ├── destinations/        # Destinations page
│   ├── tour-packages/       # Tour packages listing page
│   ├── tour-packages/[id]/  # Dynamic tour package details
│   ├── contact/            # Contact page
│   ├── globals.css         # Global styles
│   ├── layout.js           # Root layout
│   └── page.js             # Homepage
├── public/                 # Static assets
└── README.md
```

## 🎨 Design Features

- **Color Scheme**: Yellow accent color (#fbbf24) with professional gray tones
- **Typography**: Clean, modern fonts with proper hierarchy
- **Animations**: Smooth hover effects and transitions
- **Images**: High-quality Unsplash images for destinations
- **Icons**: Lucide React icons for consistency
- **Responsive**: Mobile-first approach with breakpoints

## 🚀 Getting Started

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

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

## 📱 Pages Overview

### Homepage (`/`)
- Hero section with call-to-action buttons
- Featured destinations showcase
- Tour packages preview
- Customer testimonials
- Newsletter signup section
- Footer with links and social media

### Destinations (`/destinations`)
- Grid layout of popular destinations
- Destination cards with images and descriptions
- Filter and search functionality
- Best time to visit information
- View details buttons for each destination

### Tour Packages (`/tour-packages`)
- List of available tour packages
- Pricing and duration information
- Difficulty levels and group sizes
- Discount badges
- Filter by package type
- Sort options

### Tour Package Details (`/tour-packages/[id]`)
- Image gallery
- Detailed itinerary
- What's included/excluded
- Tour highlights
- Booking form
- Meeting point information

### Contact (`/contact`)
- Contact form with validation
- Business contact information
- Operating hours
- Social media links
- Map integration placeholder

## 🎯 Key Components

- **Navbar**: Responsive navigation with mobile menu
- **Hero**: Full-screen hero section with overlay
- **Footer**: Comprehensive footer with links and information
- **Cards**: Reusable card components for destinations and packages
- **Forms**: Contact and booking forms with proper validation

## 🌟 Highlights

- **Performance**: Optimized images and lazy loading
- **Accessibility**: Semantic HTML and ARIA labels
- **SEO**: Meta tags and structured data ready
- **User Experience**: Intuitive navigation and clear CTAs
- **Modern Design**: Clean, professional aesthetic
- **Mobile Responsive**: Works perfectly on all devices

## 📦 Dependencies

- `next`: React framework
- `react`: React library
- `react-dom`: React DOM renderer
- `lucide-react`: Icon library
- `tailwindcss`: CSS framework

## 🔧 Development

This project follows Next.js 13+ App Router structure. All components are server components by default, with client components marked with `'use client'` directive where needed.

## 🚀 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
