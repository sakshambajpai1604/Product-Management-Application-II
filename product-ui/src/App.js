import React, { useState } from 'react';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import './App.css';
function App() {
  const [refresh, setRefresh] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const handleEdit = (product) => {
    setSelectedProduct(product);
    setShowForm(true);
  };
  const handleSave = () => {
    setShowForm(false);
    setSelectedProduct(null);
    setRefresh((prev) => prev + 1);
  };
  const handleCancel = () => {
    setShowForm(false);
    setSelectedProduct(null);
  };
  const handleAddNew = () => {
    setSelectedProduct(null);
    setShowForm(true);
  };
  return (
    <div className="App">
      <header className="app-header">
        <h1>Product Management</h1>
        <p>Manage your product inventory</p>
      </header>
      <div className="container">
        <aside className="sidebar">
          {showForm && (
            <ProductForm
              product={selectedProduct}
              onSave={handleSave}
              onCancel={handleCancel}
            />
          )}
          {!showForm && (
            <button className="btn-add" onClick={handleAddNew}>
              + Add New Product
            </button>
          )}
        </aside>
        <main className="main-content">
          <ProductList onRefresh={refresh} onEdit={handleEdit} />
        </main>
      </div>
    </div>
  );
}
export default App;
