package com.saksham.ProductSpring;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final ProductDB db;

    public ProductService(ProductDB db) {
        this.db = db;
    }

    public List<Product> getAllProducts() {
        return db.findAll();
    }

    public Optional<Product> getProductById(int id) {
        return db.findById(id);
    }

    public Optional<Product> getProductByName(String name) {
        return Optional.ofNullable(db.findByName(name));
    }

    public Product addProduct(Product product) {
        return db.save(product);
    }

    public Optional<Product> updateProduct(int id, Product product) {
        return db.findById(id).map(existing -> {
            existing.setName(product.getName());
            existing.setType(product.getType());
            existing.setPlace(product.getPlace());
            existing.setWarranty(product.getWarranty());
            return db.save(existing);
        });
    }

    public boolean deleteProduct(int id) {
        if (!db.existsById(id)) {
            return false;
        }

        db.deleteById(id);
        return true;
    }
}