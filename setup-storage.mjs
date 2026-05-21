import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function setupStorage() {
  console.log("Creating 'products' storage bucket...");
  const { data, error } = await supabase.storage.createBucket('products', {
    public: true,
    allowedMimeTypes: ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'],
    fileSizeLimit: 5242880 // 5MB
  });

  if (error) {
    if (error.message.includes('already exists')) {
      console.log("Bucket 'products' already exists. We are good to go!");
    } else {
      console.error("Error creating bucket:", error);
    }
  } else {
    console.log("Successfully created 'products' bucket:", data);
  }
}

setupStorage();
