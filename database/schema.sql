
DROP TABLE IF EXISTS restaurants;


CREATE TABLE restaurants (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    cuisine VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    rating NUMERIC(3, 2) NOT NULL DEFAULT 0.0 CHECK(rating >= 0.0 AND rating <= 5.0),
    delivery_time INTEGER NOT NULL,
    image_url TEXT NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO restaurants (name, cuisine, address, rating, delivery_time, image_url, description) VALUES
(
    'Pizza Bella Vista', 
    'Italian', 
    '123 Gourmet Blvd, Suite A, Food Town', 
    4.7, 
    25, 
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80', 
    'Wood-fired artisanal pizzas made with organic ingredients and authentic Italian recipe. Experience Naples in your home.'
),
(
    'The Burger Foundry', 
    'American', 
    '456 Grill Street, Downtown', 
    4.5, 
    20, 
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80', 
    'Juicy, hand-smashed craft burgers loaded with premium toppings and served with our signature crispy golden fries.'
),
(
    'Sakura Sushi & Ramen', 
    'Japanese', 
    '789 Sakura Way, Little Tokyo', 
    4.8, 
    35, 
    'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80', 
    'Freshly sliced sashimi, specialty rolls, and slow-simmered rich tonkotsu ramen crafted by traditional sushi masters.'
),
(
    'Taj Mahal Spices', 
    'Indian', 
    '101 Curry Lane, Spice District', 
    4.6, 
    30, 
    'https://images.unsplash.com/photo-1585938338392-50a59970d8ee?auto=format&fit=crop&w=600&q=80', 
    'Aromatic curries, tandoori specialties, and freshly baked garlic naan, bringing you the authentic taste of Indian heritage.'
),
(
    'Taco Fiesta', 
    'Mexican', 
    '202 Cantina Blvd, Sombrero Heights', 
    4.4, 
    15, 
    'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80', 
    'Vibrant Mexican street-style tacos, quesadillas, and loaded nachos served with fresh house-made salsa and guacamole.'
),
(
    'Sweet Treats & Patisserie', 
    'Desserts', 
    '303 Sugar Lane, Pastry Quarter', 
    4.9, 
    20, 
    'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80', 
    'Heavenly cakes, cupcakes, pastries, and decadent chocolate treats freshly baked every morning to sweeten your day.'
),
(
    'The Green Bowl', 
    'Healthy', 
    '404 Garden Drive, Wellness Park', 
    4.3, 
    25, 
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80', 
    'Nourishing salad bowls, cold-pressed juices, and gluten-free wraps tailored for a wholesome and energetic lifestyle.'
),
(
    'Golden Dragon Wok', 
    'Chinese', 
    '505 Dynasty Road, Chinatown', 
    4.5, 
    30, 
    'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80', 
    'Sizzling stir-fried noodles, sweet and sour delicacies, and steamed dim sum made fresh in our high-heat wok setup.'
),
(
    'Aroma Cafe & Brew', 
    'Cafe', 
    '606 Coffee Circle, Metro Center', 
    4.6, 
    15, 
    'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80', 
    'Premium single-origin pour-overs, smooth lattes, and freshly toasted sandwiches in a warm, cozy community hub.'
),
(
    'Bangkok Street Food', 
    'Thai', 
    '707 Orchid Lane, East End', 
    4.7, 
    35, 
    'https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=600&q=80', 
    'Experience the heat of Bangkok with our authentic Pad Thai, rich green curry, and spicy tom yum soup.'
),
(
    'Pacific Blue Seafood', 
    'Seafood', 
    '808 Marina Wharf, Coastal Edge', 
    4.8, 
    40, 
    'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80', 
    'Freshly caught fish, grilled lobsters, garlic butter prawns, and hearty clam chowder sourced directly from local fishmongers.'
);
