-- Supabase Schema for Harvi Beauty Parlour

-- Products Table
CREATE TABLE products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  stock INT DEFAULT 10
);

-- Appointments Table
CREATE TABLE appointments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  client_name VARCHAR(255) NOT NULL,
  client_email VARCHAR(255) NOT NULL,
  client_phone VARCHAR(20) NOT NULL,
  service_type VARCHAR(100) NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' -- pending, confirmed, cancelled
);

-- Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Policies for Products
-- Anyone can read products
CREATE POLICY "Public profiles are viewable by everyone."
  ON products FOR SELECT USING (true);

-- Only authenticated admins can insert/update/delete products
CREATE POLICY "Admins can insert products"
  ON products FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Admins can update products"
  ON products FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can delete products"
  ON products FOR DELETE USING (auth.role() = 'authenticated');

-- Policies for Appointments
-- Anyone can insert (book) an appointment
CREATE POLICY "Anyone can book an appointment"
  ON appointments FOR INSERT WITH CHECK (true);

-- Only admins can read, update, or delete appointments
CREATE POLICY "Admins can read appointments"
  ON appointments FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can update appointments"
  ON appointments FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can delete appointments"
  ON appointments FOR DELETE USING (auth.role() = 'authenticated');

-- SEO Metadata Table
CREATE TABLE seo_metadata (
  page_route VARCHAR(255) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  keywords TEXT,
  og_image TEXT
);

-- Enable RLS for SEO
ALTER TABLE seo_metadata ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read SEO"
  ON seo_metadata FOR SELECT USING (true);

CREATE POLICY "Admins can manage SEO"
  ON seo_metadata FOR ALL USING (auth.role() = 'authenticated');

-- Seed initial SEO data
INSERT INTO seo_metadata (page_route, title, description, keywords) VALUES
('/', 'Harvi Beauty Parlour | Premium Salon Services', 'Experience luxury beauty services at Harvi Beauty Parlour.', 'beauty, salon, makeup, hair'),
('/shop', 'Shop Premium Beauty Products | Harvi', 'Browse our luxury collection of beauty products.', 'shop, beauty products, cosmetics'),
('/book', 'Book an Appointment | Harvi Beauty', 'Reserve your spot for a premium beauty experience.', 'book, appointment, salon');
CREATE POLICY "Admins can read appointments"
  ON appointments FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can update appointments"
  ON appointments FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can delete appointments"
  ON appointments FOR DELETE USING (auth.role() = 'authenticated');
