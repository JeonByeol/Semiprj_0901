import React from "react";
import { useOutletContext } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { STATIC_PRODUCTS } from "../data/products";
import ImageSlider from "../components/ImageSlider";

const HomePage = () => {
  const { onNavigate } = useOutletContext();
  <div className="container mx-auto py-16 px-6 space-y-16">
    <ImageSlider />
    <div>
      <h2 className="text-3xl font-bold text-center mb-10">
        Featured Products
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {STATIC_PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onProductClick={(id) => onNavigate("product", { productId: id })}
          />
        ))}
      </div>
    </div>
  </div>;
};

export default HomePage;
