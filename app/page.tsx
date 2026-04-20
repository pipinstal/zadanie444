import ProductList from "@/components/product-list";
import { Product } from "@/types";

export default function Home() {

  const products: Product[] = [
    {
      id: 1,
      brand: "Darling",
      name: "Magic glow",
      description: "Эта маска насыщена ферментами органического происхождения и суперкомплексом из неацинамида, церамидов и экстракта киви.",
      price: 250,
      volume: "30г",
      imageUrl: "/placeholder.jpg" 
    },
    {
      id: 2,
      brand: "LUNA",
      name: "longlasting tip cover-fit",
      description: "Создай безупречный макияж со стойким консиллером, который скроет любые несовершенства.",
      price: 969,
      volume: "7,5г",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 3,
      brand: "Sol De Janeiro",
      name: "cheirosa 62",
      description: "Парфюмированный мист для тела и волос. Тёплая гурманская композиция отображающая дух Бразилии, погружает в беззаботную атмосферу вечного лета",
      price: 3250,
      volume: "90мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 4,
      brand: "FELCE AZZURRA",
      name: "original timeless essence",
      description: "Гель для душа насыщеный эфирными маслами, состоящий более чем из 100 ингридиентов, имеющий нежную текстуру.",
      price: 445,
      volume: "250мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 5,
      brand: "INFLUENCE BEAUTY",
      name: "futuristic",
      description: "Футуристичная туш ультрачерного цвета с эфектом объёма 5D.",
      price: 753,
      volume: "9мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 6,
      brand: "for me",
      name: "nuts & crumbs",
      description: "Скраб с натуральной морсой солью, эффективно отшелушивает и увлажняет.",
      price: 540,
      volume: "400г",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 7,
      brand: "LUXEVISAGE",
      name: "icon lips glossy volume",
      description: "Суперглянцевый блеск с мелким шиммером придаёт губам визуальный объём.",
      price: 250,
      volume: "3,4г",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 8,
      brand: "ANUA",
      name: "peach 77% + niacin",
      description: "Тонер-эссенция с экстрактом персика и ниацинамидом мягко отшилушивает, смягчает и разглаживает кожу.",
      price: 2503,
      volume: "250мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 9,
      brand: "TASHE PROFESSIONAL",
      name: "intense recovery",
      description: "Интенсивно восстанавливающая маска для волос с экстрактом протеинов шелка и маслом кокоса.",
      price: 577,
      volume: "500мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 10,
      brand: "MAKEUP REVOLUTION",
      name: "mousse blush",
      description: "Муссовые румяна, с кремовой взбитой текстурой создают на коже эффект мягкого фокуса.",
      price: 889,
      volume: "6г",
      imageUrl: "/placeholder.jpg"
    },
   
  ];

  return (
    <main className="min-h-screen p-8 md:p-12 lg:p-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center md:text-left">
          <h1 className="text-4xl font-extrabold tracking-tight text-purple-900 mb-4">
            Каталог товаров
          </h1>
        </header>

        <ProductList products={products} />
      </div>
    </main>
  );
}