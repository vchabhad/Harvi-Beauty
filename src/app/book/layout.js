import { getSeoMetadata } from '../actions';

export async function generateMetadata() {
  const seo = await getSeoMetadata('/book');
  return {
    title: seo?.title || 'Book Appointment',
    description: seo?.description || '',
    keywords: seo?.keywords || '',
    openGraph: {
      images: [seo?.og_image || 'https://via.placeholder.com/1200x630?text=Book+Appointment']
    }
  };
}

export default function BookLayout({ children }) {
  return <>{children}</>;
}
