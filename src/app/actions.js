"use server";

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

export async function fetchAdminData() {
  const { data: products } = await supabaseAdmin.from('products').select('*').order('created_at', { ascending: false });
  const { data: appointments } = await supabaseAdmin.from('appointments').select('*').order('appointment_date', { ascending: false });
  const { data: seo } = await supabaseAdmin.from('seo_metadata').select('*');
  
  return { 
    products: products || [], 
    appointments: appointments || [],
    seo: seo || []
  };
}

export async function deleteAppointment(id) {
  const { error } = await supabaseAdmin.from('appointments').delete().eq('id', id);
  if (error) throw error;
  return true;
}

export async function deleteProduct(id) {
  const { error } = await supabaseAdmin.from('products').delete().eq('id', id);
  if (error) throw error;
  return true;
}

async function uploadImage(file) {
  if (!file || file.size === 0) return null;
  
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random()}.${fileExt}`;
  const { data, error } = await supabaseAdmin.storage.from('products').upload(fileName, file);
  
  if (error) {
    console.error("Upload error:", error);
    throw error;
  }
  
  const { data: publicUrlData } = supabaseAdmin.storage.from('products').getPublicUrl(fileName);
  return publicUrlData.publicUrl;
}

export async function addProduct(formData) {
  const imageFile = formData.get('image_file');
  let imageUrl = formData.get('image_url') || 'https://via.placeholder.com/300x250?text=Product';

  if (imageFile && imageFile.size > 0) {
    imageUrl = await uploadImage(imageFile);
  }

  const product = {
    title: formData.get('title'),
    price: parseFloat(formData.get('price')),
    description: formData.get('description'),
    image_url: imageUrl
  };
  
  const { data, error } = await supabaseAdmin.from('products').insert([product]).select();
  if (error) throw error;
  return data[0];
}

export async function bookAppointment(appointmentData) {
  const { error } = await supabaseAdmin.from('appointments').insert([appointmentData]);
  if (error) throw error;
  return true;
}

export async function updateAppointment(id, data) {
  const { error } = await supabaseAdmin.from('appointments').update(data).eq('id', id);
  if (error) throw error;
  return true;
}

export async function updateProduct(id, formData) {
  const imageFile = formData.get('image_file');
  let imageUrl = formData.get('image_url');

  if (imageFile && imageFile.size > 0) {
    imageUrl = await uploadImage(imageFile);
  }

  const product = {
    title: formData.get('title'),
    price: parseFloat(formData.get('price')),
    description: formData.get('description'),
  };

  if (imageUrl) {
    product.image_url = imageUrl;
  }
  
  const { error } = await supabaseAdmin.from('products').update(product).eq('id', id);
  if (error) throw error;
  return true;
}

export async function updateSeoMetadata(route, data) {
  const { error } = await supabaseAdmin.from('seo_metadata').upsert({ page_route: route, ...data });
  if (error) throw error;
  return true;
}

export async function getSeoMetadata(route) {
  const { data } = await supabaseAdmin.from('seo_metadata').select('*').eq('page_route', route).single();
  return data;
}
