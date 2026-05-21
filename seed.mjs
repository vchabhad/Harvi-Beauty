import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing credentials");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  console.log("Seeding data...");

  // Insert mock products
  const products = [
    { title: 'Rose Gold Glow Serum', price: 45.00, description: 'Achieve a radiant, youthful glow with our signature rose gold infused face serum.', image_url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop' },
    { title: 'Luxury Hydrating Cream', price: 65.00, description: 'Deeply moisturizing night cream with hyaluronic acid and natural botanical extracts.', image_url: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=600&auto=format&fit=crop' },
    { title: 'Premium Hair Elixir', price: 35.00, description: 'Repair and protect your hair with our lightweight, nutrient-rich hair oil.', image_url: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=600&auto=format&fit=crop' },
    { title: 'Velvet Matte Lipstick', price: 25.00, description: 'Long-lasting, non-drying matte lipstick available in our signature "Nude Blush" shade.', image_url: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=600&auto=format&fit=crop' }
  ];

  const { data: pData, error: pError } = await supabase.from('products').insert(products);
  if (pError) console.error("Error inserting products:", pError);
  else console.log("Products inserted!");

  // Insert mock appointment
  const appointment = {
    client_name: 'Jane Doe',
    client_email: 'jane@example.com',
    client_phone: '123-456-7890',
    service_type: 'Hair Styling',
    appointment_date: '2026-06-01',
    appointment_time: '14:00'
  };

  const { data: aData, error: aError } = await supabase.from('appointments').insert([appointment]);
  if (aError) console.error("Error inserting appointment:", aError);
  else console.log("Appointment inserted!");

  console.log("Seeding complete.");
}

seed();
