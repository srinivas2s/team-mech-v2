import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import './Products.css';

const products = [
  {
    id: 1,
    name: "Team Mechanics Pro Motor 2400KV",
    category: "Motors",
    price: 34.99,
    image: "/images/motor.png",
    rating: 4.9,
    reviews: 128
  },
  {
    id: 2,
    name: "Team Mechanics 50A BLHeli_32 ESC",
    category: "Speed Controllers",
    price: 45.00,
    image: "/images/esc.png",
    rating: 4.8,
    reviews: 94
  },
  {
    id: 3,
    name: "FlySky FS-i6X Transmitter",
    category: "Controllers",
    price: 55.99,
    image: "/images/flysky.png",
    rating: 4.7,
    reviews: 215
  },
  {
    id: 4,
    name: "Team Mechanics RC Racing Wheels",
    category: "Accessories",
    price: 29.50,
    image: "/images/wheels.png",
    rating: 4.6,
    reviews: 87
  },
  {
    id: 5,
    name: "Team Mechanics 4S 1500mAh LiPo",
    category: "Batteries",
    price: 24.99,
    image: "/images/battery.png",
    rating: 4.9,
    reviews: 312
  }
];

export default function Products() {
  return (
    <section className="products section" id="products">
      <div className="container">
        <div className="products__header">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Featured Stock</span>
            <h2 className="section-title">Latest <span className="highlight">Components</span></h2>
          </motion.div>
          
          <motion.button 
            className="btn btn--secondary products__view-all"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            View Full Catalog
          </motion.button>
        </div>

        <div className="products__grid">
          {products.map((product, i) => (
            <motion.div 
              key={product.id}
              className="product-card glass-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="product-card__image-container">
                <img src={product.image} alt={product.name} className="product-card__image" />
                <button className="product-card__cart-btn" aria-label="Add to cart">
                  <ShoppingCart size={20} />
                </button>
              </div>
              <div className="product-card__content">
                <span className="product-card__category">{product.category}</span>
                <h3 className="product-card__title">{product.name}</h3>
                <div className="product-card__footer">
                  <div className="product-card__price">${product.price.toFixed(2)}</div>
                  <div className="product-card__rating">
                    <Star size={14} className="star-icon" fill="currentColor" />
                    <span>{product.rating}</span>
                    <span className="reviews">({product.reviews})</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
