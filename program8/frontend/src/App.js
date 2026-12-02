import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api/products';

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  // Fetch all products
  const load = () => fetch(API).then(r => r.json()).then(setProducts);
  useEffect(() => {
    load();
  }, []);

  // Add product
  const add = async () => {
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price: +price })
    });
    setName(''); setPrice(''); load(); // Reset and reload
  };

  // Delete product
  const remove = async (id) => {
    await fetch(API + '/' + id, { method: 'DELETE' });
    load();
  };

  return (
    <div style={{ fontFamily: 'Arial', margin: 30 }}>
      <h2>Product Store (React + Express)</h2>
      
      {/* Add Form */}
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
      <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Price" type="number" />
      <button onClick={add}>Add Product</button>

      {/* List */}
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} - Rs. {p.price}
            <button onClick={() => remove(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;