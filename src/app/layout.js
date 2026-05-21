import './globals.css';
import { getSeoMetadata } from './actions';
import Navbar from './components/Navbar';

export async function generateMetadata() {
  const seo = await getSeoMetadata('/');
  return {
    title: seo?.title || 'Harvi Beauty Parlour',
    description: seo?.description || 'Premium Salon Services',
    keywords: seo?.keywords || 'beauty parlour',
    openGraph: {
      images: [seo?.og_image || 'https://via.placeholder.com/1200x630?text=Harvi+Beauty']
    }
  };
}

export default function RootLayout({ children }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "name": "Harvi Beauty Parlour",
    "image": "https://via.placeholder.com/1200x630?text=Harvi+Beauty",
    "@id": "",
    "url": "https://harvibeauty.com",
    "telephone": "1234567890",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Beauty Lane",
      "addressLocality": "Your City",
      "addressRegion": "Your State",
      "postalCode": "12345",
      "addressCountry": "US"
    },
    "priceRange": "$$"
  };

  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
