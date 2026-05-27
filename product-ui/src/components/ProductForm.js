import React, { useState, useEffect, useCallback } from 'react';
import { ProductService } from '../services/ProductService';
import './ProductForm.css';
function ProductForm({ product, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    place: '',
    warranty: '',
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData(product);
    } else {
      setFormData({ name: '', type: '', place: '', warranty: '' });
    }
  }, [product]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'warranty' ? parseInt(value) || '' : value,
    }));
  }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    if (!formData.name || !formData.type || !formData.place || !formData.warranty) {
      setError('All fields are required');
      setLoading(false);
      return;
    }
    try {
      if (product && product.id) {
        await ProductService.updateProduct(product.id, formData);
      } else {
        await ProductService.createProduct(formData);
      }
      onSave();
      setFormData({ name: '', type: '', place: '', warranty: '' });
    } catch (err) {
      setError(err.message || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  }, [formData, product, onSave]);
  return (
    <div className="product-form">
      <h2>{product && product.id ? 'Edit Product' : 'Add Product'}</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label>Type:</label>
          <input
            type="text"
            name="type"
            value={formData.type}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label>Place:</label>
          <input
            type="text"
            name="place"
            value={formData.place}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label>Warranty (years):</label>
          <input
            type="number"
            name="warranty"
            value={formData.warranty}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div className="form-buttons">
          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </button>
          <button type="button" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
export default ProductForm;
