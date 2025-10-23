import Image from "next/image";
import { useEffect, useState } from "react";

interface Rating {
  rate: number;
  count: number;
}

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

export function LazyComponent({ productsProp }: { productsProp: Product[] }) {
  const formatCurrency = (
    amount: number,
    locale = "en-US",
    currency = "USD"
  ) => {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currency,
    }).format(amount);
  };

  return (
    <div className="container">
      {productsProp.map((product: Product, index: number) => (
        <div className="product" key={index}>
          <div className="product-picture">
            <Image
              src={product.image}
              alt={product.title}
              loading="lazy"
              width={220}
              height={220}
            />
          </div>
          <div className="product-info">
            <h5 className="categories">{product.category}</h5>
            <h4 className="title">{product.title}</h4>
            <h3 className="price">
              <span>{formatCurrency(product.price, "en-US", "USD")}</span>
            </h3>
            <button>Add to bag</button>
          </div>
        </div>
      ))}
    </div>
  );
}
