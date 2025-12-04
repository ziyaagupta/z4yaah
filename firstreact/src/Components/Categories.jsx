import React, { useState } from 'react';
import './Categories.css';

const foodCategories = [
  { id: 'fastfood', name: 'Fast Food' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'drinks', name: 'Drinks' }
];

const foods = {
  fastfood: [
    { id: 1, name: 'Cheese Burger', img: 'https://images.immediate.co.uk/production/volatile/sites/2/2020/04/Cheeseburger-74e8cde.jpg', description: 'Juicy grilled beef patty with cheese and lettuce.', price: 6.99, rating: 5 },
    { id: 2, name: 'French Fries', img: 'https://www.mcdonalds.com.sg/sites/default/files/2025-02/French%20Fries%20-%20L.jpg', description: 'Crispy golden fries with a sprinkle of salt.', price: 2.99, rating: 4 },
    { id: 3, name: 'Veggie Pizza', img: 'https://j6e2i8c9.delivery.rocketcdn.me/wp-content/uploads/2016/02/veggie-pizza-3-1.jpg', description: 'Loaded with fresh veggies and mozzarella cheese.', price: 8.99, rating: 5 },
    { id: 4, name: 'Chicken Sandwich', img: 'https://thetableofspice.com/wp-content/uploads/2023/01/DSC_5572.jpg', description: 'Crispy chicken fillet with spicy mayo.', price: 5.99, rating: 4 },
    { id: 5, name: 'Tacos', img: 'https://www.thefoodinmybeard.com/content/taco/whitepeople/wpt10.jpg', description: 'Soft tortilla filled with seasoned beef and veggies.', price: 4.49, rating: 5 },
    { id: 6, name: 'Hot Dog', img: 'https://www.marthastewart.com/thmb/ftlYKSIIFCv3EXTLei7pne15vO8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/MSL-355870-chicago-dog-hero1-3803e5f8a0374fe3b332f4f0f9f6d9ac.jpeg', description: 'Grilled sausage in a fresh bun with ketchup and mustard.', price: 3.99, rating: 4 }
  ],
  desserts: [
    { id: 7, name: 'Chocolate Cake', img: 'https://static.toiimg.com/thumb/53096885.cms?imgsize=1572013&width=800&height=800', description: 'Rich and moist chocolate layered cake.', price: 4.99, rating: 5 },
    { id: 8, name: 'Ice Cream', img: 'https://www.savoryonline.com/app/uploads/recipes/234767/ice-cream-sundaes-with-two-ingredient-hard-shell.jpg', description: 'Creamy vanilla ice cream with toppings.', price: 3.49, rating: 4 },
    { id: 9, name: 'Donuts', img: 'https://cdn.craft.cloud/224393fa-1975-4d80-9067-ada3cb5948ca/assets/donut_detail_1-0016_2022.jpg', description: 'Soft donuts glazed with chocolate and sugar.', price: 2.99, rating: 5 },
    { id: 10, name: 'Cupcake', img: 'https://assets.winni.in/product/primary/2021/8/53331.jpeg?dpr=1&w=500', description: 'Fluffy cupcakes with creamy frosting.', price: 2.49, rating: 4 },
    { id: 11, name: 'Brownie', img: 'https://www.generalmillsindiabfs.in/wp-content/uploads/2021/04/Oreo-Brownie.jpg', description: 'Fudgy chocolate brownie topped with nuts.', price: 3.99, rating: 5 },
    { id: 12, name: 'Cheesecake', img: 'https://www.allrecipes.com/thmb/Nkt59hJQqIBOUK7mQLoQZsYuSFM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-194369-philadelphia-oreo-no-bake-cheesecake-ddmfs-1x2-c389af5485bf4792b80da733ac3cc989.jpg', description: 'Classic New York-style cheesecake.', price: 5.49, rating: 5 }
  ],
  drinks: [
    { id: 13, name: 'Cold Coffee', img: 'https://www.milkmaid.in/sites/default/files/2024-05/Cold-Coffee-335x300.jpg', description: 'Iced coffee with milk and sugar.', price: 3.99, rating: 4 },
    { id: 14, name: 'Smoothie', img: 'https://joybauer.com/wp-content/uploads/2025/03/IMG_9101.jpg', description: 'Healthy mixed fruit smoothie.', price: 4.49, rating: 5 },
    { id: 15, name: 'Lemonade', img: 'https://easyhealthyrecipes.com/wp-content/uploads/2020/07/slushy-frozen-lemonade-2.jpg', description: 'Freshly squeezed lemonade.', price: 2.99, rating: 4 },
    { id: 16, name: 'Milkshake', img: 'https://www.foodandwine.com/thmb/_rhSf9y1TCMtFUNlGuCqfADZ8q8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Black-and-White-Milkshake-FT-MAG-RECIPE-0325-c41193710f4944d6a19ecbd8498e6850.jpg', description: 'Thick chocolate milkshake.', price: 4.99, rating: 5 },
    { id: 17, name: 'Tea', img: 'https://www.trewithendairy.co.uk/wp-content/uploads/2024/08/Masala-Chai-Tea-1.png', description: 'Classic hot tea with milk and sugar.', price: 1.99, rating: 4 },
    { id: 18, name: 'Soda', img: 'https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/x0ksndygdpunesl2tsc2', description: 'Chilled soft drink.', price: 1.49, rating: 3 }
  ]
};

function StarRating({ rating }) {
  return (
    <div className="star-rating" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <span key={i} className={i < rating ? 'star filled' : 'star'}>
          ★
        </span>
      ))}
    </div>
  );
}

function Categories() {
  const [selectedCategory, setSelectedCategory] = useState('fastfood');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFoods = foods[selectedCategory].filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2>Food Categories</h2>
        <ul>
          {foodCategories.map((cat) => (
            <li
              key={cat.id}
              className={cat.id === selectedCategory ? 'active' : ''}
              onClick={() => {
                setSelectedCategory(cat.id);
                setSearchTerm('');
              }}
            >
              {cat.name}
            </li>
          ))}
        </ul>
      </aside>

      <main className="main-content">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search food..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="product-grid">
          {filteredFoods.length > 0 ? (
            filteredFoods.map(({ id, name, img, description, price, rating }) => (
              <div className="card" key={id}>
                <div className="card-image">
                  <img src={img} alt={name} />
                </div>
                <div className="card-content">
                  <h3>{name}</h3>
                  <p className="description">{description}</p>
                  <div className="price-rating">
                    <span className="price">${price.toFixed(2)}</span>
                    <StarRating rating={rating} />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No items found.</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default Categories;
