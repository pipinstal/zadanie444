import { ProductList } from "@/components/ProductList";
import { Product } from "@/types/product";


const products: Product[] = [
  {
    id: 1,
    name: "Игровая мышь Logitech G502",
    price: 8990,
    category: "Мыши",
    image: "https://placehold.co/400x300/1e293b/ffffff?text=G502",
    rating: 4.8,
    inStock: true,
    description: "Высокоточная игровая мышь с 11 программируемыми кнопками"
  },
  {
    id: 2,
    name: "Механическая клавиатура Redragon",
    price: 12990,
    category: "Клавиатуры",
    image: "https://placehold.co/400x300/1e293b/ffffff?text=Redragon",
    rating: 4.7,
    inStock: true,
    description: "RGB подсветка, переключатели Red Switch"
  },
  {
    id: 3,
    name: "Монитор Samsung Odyssey G5",
    price: 89990,
    category: "Мониторы",
    image: "https://placehold.co/400x300/1e293b/ffffff?text=Odyssey",
    rating: 4.9,
    inStock: true,
    description: "27 дюймов, 144Hz, 1ms, QHD"
  },
  {
    id: 4,
    name: "Игровое кресло Cougar Armor",
    price: 49990,
    category: "Кресла",
    image: "https://placehold.co/400x300/1e293b/ffffff?text=Armor",
    rating: 4.6,
    inStock: false,
    description: "Эргономичное кресло с поддержкой поясницы"
  },
  {
    id: 5,
    name: "Видеокарта RTX 4060 Ti",
    price: 119990,
    category: "Комплектующие",
    image: "https://placehold.co/400x300/1e293b/ffffff?text=RTX+4060",
    rating: 4.8,
    inStock: true,
    description: "8GB GDDR6, DLSS 3, трассировка лучей"
  },
  {
    id: 6,
    name: "Процессор AMD Ryzen 7",
    price: 79990,
    category: "Комплектующие",
    image: "https://placehold.co/400x300/1e293b/ffffff?text=Ryzen+7",
    rating: 4.9,
    inStock: true,
    description: "8 ядер, 16 потоков, до 4.8GHz"
  },
  {
    id: 7,
    name: "SSD Samsung 1TB",
    price: 24990,
    category: "Комплектующие",
    image: "https://placehold.co/400x300/1e293b/ffffff?text=SSD+1TB",
    rating: 4.7,
    inStock: true,
    description: "NVMe M.2, скорость чтения 7000MB/s"
  },
  {
    id: 8,
    name: "Наушники HyperX Cloud II",
    price: 15990,
    category: "Аудио",
    image: "https://placehold.co/400x300/1e293b/ffffff?text=HyperX",
    rating: 4.8,
    inStock: true,
    description: "7.1 виртуальный звук, шумоподавление"
  },
  {
    id: 9,
    name: "Веб-камера Logitech C920",
    price: 18990,
    category: "Периферия",
    image: "https://placehold.co/400x300/1e293b/ffffff?text=C920",
    rating: 4.5,
    inStock: true,
    description: "Full HD 1080p, автофокус"
  },
  {
    id: 10,
    name: "Коврик для мыши Razer Gigantus",
    price: 3990,
    category: "Мыши",
    image: "https://placehold.co/400x300/1e293b/ffffff?text=Razer",
    rating: 4.4,
    inStock: true,
    description: "Большой коврик с текстурой под контроль"
  },
  {
    id: 11,
    name: "Блок питания Corsair 750W",
    price: 27990,
    category: "Комплектующие",
    image: "https://placehold.co/400x300/1e293b/ffffff?text=Corsair",
    rating: 4.8,
    inStock: false,
    description: "80 Plus Gold, модульный"
  },
  {
    id: 12,
    name: "Колонки JBL Quantum Duo",
    price: 22990,
    category: "Аудио",
    image: "https://placehold.co/400x300/1e293b/ffffff?text=JBL",
    rating: 4.6,
    inStock: true,
    description: "RGB подсветка, Bluetooth 5.0"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
       
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🛍️ Компьютерный магазин
          </h1>
          <p className="text-gray-500">Лучшие товары для геймеров и профессионалов</p>
          <div className="mt-2 text-sm text-gray-400">
            📦 Всего товаров: {products.length}
          </div>
        </div>

        
        <ProductList products={products} />
      </div>
    </main>
  );
}