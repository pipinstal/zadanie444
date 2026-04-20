// components/ProductList.tsx - КЛИЕНТСКИЙ КОМПОНЕНТ
"use client";

import { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";
import { useState } from "react";

// Типизация пропсов - переменная : тип данных(структура)
interface ProductListProps {
  products: Product[];  // products : массив объектов Product
}

export function ProductList({ products }: ProductListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortType, setSortType] = useState<"default" | "price-asc" | "price-desc">("default");

  // Получаем уникальные категории
  const categories = ["all", ...new Set(products.map(p => p.category))];

  // Фильтрация товаров
  let filteredProducts = products;
  if (selectedCategory !== "all") {
    filteredProducts = products.filter(product => product.category === selectedCategory);
  }

  // Сортировка товаров
  let sortedProducts = [...filteredProducts];
  if (sortType === "price-asc") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortType === "price-desc") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div>
      {/* Панель фильтров */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-8">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-2">
            <span className="font-medium text-gray-700 mr-2">📂 Категории:</span>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1 rounded-full text-sm transition-all ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {category === "all" ? "Все" : category}
              </button>
            ))}
          </div>

          <div className="flex gap-2 items-center">
            <span className="font-medium text-gray-700">💰 Сортировка:</span>
            <select
              value={sortType}
              onChange={(e) => setSortType(e.target.value as any)}
              className="px-3 py-1 border rounded-lg bg-white"
            >
              <option value="default">По умолчанию</option>
              <option value="price-asc">Цена ↑ (дешевле)</option>
              <option value="price-desc">Цена ↓ (дороже)</option>
            </select>
          </div>
        </div>
      </div>

      {/* ГЕНЕРАЦИЯ ЭЛЕМЕНТОВ - динамическое создание JSX-разметки на основе данных */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sortedProducts.map((product) => (
          // key - обязательный идентификатор для генерации элементов
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Если товаров нет */}
      {sortedProducts.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg">
          <p className="text-gray-500">😕 Товаров в этой категории нет</p>
        </div>
      )}
    </div>
  );
}