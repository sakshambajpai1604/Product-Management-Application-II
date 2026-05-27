const API_BASE_URL = 'http://localhost:8080/api/products';

// Configure CORS headers
const headers = {
  'Content-Type': 'application/json',
};

export const ProductService = {
  // Get all products
  getAllProducts: async () => {
    try {
      const response = await fetch(API_BASE_URL, { headers });
      if (!response.ok) throw new Error('Failed to fetch products');
      return await response.json();
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  // Get product by ID
  getProductById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, { headers });
      if (!response.ok) throw new Error('Product not found');
      return await response.json();
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  },

  // Get product by name
  getProductByName: async (name) => {
    try {
      const response = await fetch(`${API_BASE_URL}/search?name=${encodeURIComponent(name)}`, {
        headers,
      });
      if (!response.ok) throw new Error('Product not found');
      return await response.json();
    } catch (error) {
      console.error(`Error searching product by name:`, error);
      throw error;
    }
  },

  // Create product
  createProduct: async (product) => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify(product),
      });
      if (!response.ok) throw new Error('Failed to create product');
      return await response.json();
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  // Update product
  updateProduct: async (id, product) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(product),
      });
      if (!response.ok) throw new Error('Failed to update product');
      return await response.json();
    } catch (error) {
      console.error(`Error updating product ${id}:`, error);
      throw error;
    }
  },

  // Delete product
  deleteProduct: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        headers,
      });
      if (!response.ok) throw new Error('Failed to delete product');
      return response.status === 204 ? null : await response.json();
    } catch (error) {
      console.error(`Error deleting product ${id}:`, error);
      throw error;
    }
  },
};

