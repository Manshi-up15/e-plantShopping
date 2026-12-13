import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

const px = (path) => `https://cdn.pixabay.com/photo/${path}_1280.jpg`;
const un = (id) => `https://images.unsplash.com/photo-${id}?w=600&auto=format&fit=crop`;
const plant = (name, image, cost, description) => ({ name, image, cost, description });

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      plant('Snake Plant', px('2021/01/22/06/04/snake-plant-5939187'), '$15', 'Produces oxygen at night.'),
      plant('Spider Plant', px('2018/07/11/06/47/chlorophytum-3530413'), '$12', 'Filters formaldehyde from the air.'),
      plant('Peace Lily', px('2019/06/12/14/14/peace-lilies-4269365'), '$18', 'Removes mold spores.'),
      plant('Boston Fern', px('2020/04/30/19/52/boston-fern-5114414'), '$20', 'Adds humidity to the air.'),
      plant('Rubber Plant', px('2020/02/15/11/49/flower-4850729'), '$17', 'Easy to care for.'),
      plant('Aloe Vera', px('2018/04/02/07/42/leaf-3283175'), '$14', 'Soothes skin and freshens air.'),
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      plant('Lavender', un('1611909023032-2d6b3134ecba'), '$20', 'Calming scent.'),
      plant('Jasmine', un('1592729645009-b96d1e63d14b'), '$18', 'Sweet fragrance that helps you relax.'),
      plant('Rosemary', px('2019/10/11/07/12/rosemary-4541241'), '$15', 'Fresh, herbal aroma.'),
      plant('Mint', px('2016/01/07/18/16/mint-1126282'), '$12', 'Refreshing, great in teas.'),
      plant('Lemon Balm', px('2019/09/16/07/41/balm-4480134'), '$14', 'Light citrus scent.'),
      plant('Hyacinth', px('2019/04/07/20/20/hyacinth-4110726'), '$22', 'Richly scented blooms.'),
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      plant('ZZ Plant', un('1632207691143-643e2a9a9361'), '$25', 'Thrives in low light.'),
      plant('Pothos', px('2018/11/15/10/32/plants-3816945'), '$10', 'Tolerates neglect.'),
      plant('Cast Iron Plant', px('2017/02/16/18/04/cast-iron-plant-2072008'), '$20', 'Very hardy foliage.'),
      plant('Succulents', px('2016/11/21/16/05/cacti-1846147'), '$18', 'Needs little water.'),
      plant('Aglaonema', px('2014/10/10/04/27/aglaonema-482915'), '$22', 'Colourful, easy indoor plant.'),
    ],
  },
];

const linkStyle = { color: 'white', fontSize: '24px', textDecoration: 'none' };

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const isInCart = (name) => cart.some((item) => item.name === name);

  const go = (action) => (e) => {
    e.preventDefault();
    action();
  };

  return (
    <div>
      <nav className="navbar" style={{ backgroundColor: '#4CAF50', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <div className="tag">
          <div className="luxury">
            <img src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png" alt="Paradise Nursery logo" />
            <a href="/" onClick={go(onHomeClick)}>
              <h3 style={{ color: 'white' }}>Paradise Nursery</h3>
              <i style={{ color: 'white' }}>Where Green Meets Serenity</i>
            </a>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '48px', alignItems: 'center' }}>
          <a href="#" style={linkStyle} onClick={go(onHomeClick)}>Home</a>
          <a href="#" style={linkStyle} onClick={go(() => setShowCart(false))}>Plants</a>
          <a href="#" style={linkStyle} onClick={go(() => setShowCart(true))}>
            🛒 Cart ({totalQuantity})
          </a>
        </div>
      </nav>

      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        <div className="product-grid">
          {plantsArray.map(({ category, plants }) => (
            <section key={category}>
              <div className="plantname_heading">
                <h2 className="plant_heading">{category}</h2>
              </div>
              <div className="product-list">
                {plants.map((p) => (
                  <div className="product-card" key={p.name}>
                    <img className="product-image" src={p.image} alt={p.name} />
                    <div className="product-title">{p.name}</div>
                    <p>{p.description}</p>
                    <div className="product-price">{p.cost}</div>
                    <button
                      className={`product-button ${isInCart(p.name) ? 'added-to-cart' : ''}`}
                      disabled={isInCart(p.name)}
                      onClick={() => dispatch(addItem(p))}
                    >
                      {isInCart(p.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
