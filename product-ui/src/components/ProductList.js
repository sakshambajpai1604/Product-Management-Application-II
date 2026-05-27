import React, { useState, useEffect, useCallback } from 'react';
import { ProductService } from '../services/ProductService';
import './ProductList.css';
function ProductList({ onRefresh, onEdit }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await ProductService.getAllProducts();
      setProducts(data);
    } catch (err) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [onRefresh, fetchProducts]);
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await ProductService.deleteProduct(id);
        setProducts(products.filter((p) => p.id !== id));
      } catch (err) {
        setError('Failed to delete product');
      }
    }
  };
  if (loading) return <div className="loading">Loading...</div>;
  return (
    <div className="product-list">
      <h2>Products</h2>
      {error && <div className="error">{error}</div>}
      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        <table className="products-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Type</th>
              <th>Place</th>
              <th>Warranty</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.type}</td>
                <td>{product.place}</td>
                <td>{product.warranty}y</td>
                <td>
                  <button onClick={() => onEdit(product)}>Edit</button>
                  <button onClick={() => handleDelete(product.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
export default ProductList;
