import { getSeoMetadata } from '../actions';

export async function generateMetadata() {
  const seo = await getSeoMetadata('/shop');
  return {
    title: seo?.title || 'Shop',
    description: seo?.description || '',
    keywords: seo?.keywords || '',
    openGraph: {
      images: [seo?.og_image || 'https://via.placeholder.com/1200x630?text=Shop']
    }
  };
}

export default function ShopLayout({ children }) {
  return <>{children}</>;
}
