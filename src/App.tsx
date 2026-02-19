import { useMemo, useState, useEffect } from 'react'
import './App.css'

// ========== ТИПЫ ДЛЯ БЭКЕНДА ==========
interface Category {
  id: number
  name: string
  slug: string
  image?: string
  description?: string
  productCount: number
}

interface Product {
  id: number
  name: string
  category: Category
  price: number
  originalPrice?: number
  unit: string
  images: string[]
  tags: string[]
  stock: number
  stockUnit: string
  rating: number
  reviewCount: number
  shortDescription: string
  description: string
  specifications: Record<string, string>
  features: string[]
  vendor: {
    id: number
    name: string
    rating: number
    deliveryTime: string
  }
  shipping: {
    free: boolean
    minDays: number
    maxDays: number
  }
  createdAt: string
  updatedAt: string
  isNew: boolean
  isBestseller: boolean
}

interface CartItem {
  productId: number
  quantity: number
  addedAt: string
}

// ========== МОК ДАННЫЕ ==========
const categories: Category[] = [
  { id: 1, name: 'Сухие смеси', slug: 'dry-mixtures', description: 'Цемент, штукатурки, шпаклевки', productCount: 1240 },
  { id: 2, name: 'Кровля', slug: 'roofing', description: 'Металлочерепица, профнастил, мягкая кровля', productCount: 856 },
  { id: 3, name: 'Теплоизоляция', slug: 'insulation', description: 'Утеплители, пароизоляция', productCount: 642 },
  { id: 4, name: 'Отделка', slug: 'finishing', description: 'Гипсокартон, краски, обои', productCount: 2150 },
  { id: 5, name: 'Арматура', slug: 'reinforcement', description: 'Арматура, сетка, проволока', productCount: 478 },
  { id: 6, name: 'Инструменты', slug: 'tools', description: 'Электроинструмент, ручной инструмент', productCount: 1890 },
  { id: 7, name: 'Электрика', slug: 'electrical', description: 'Кабели, розетки, выключатели', productCount: 1320 },
  { id: 8, name: 'Сантехника', slug: 'plumbing', description: 'Трубы, фитинги, смесители', productCount: 967 }
]

const products: Product[] = [
  // Сухие смеси (категория 0) - 6 товаров
  {
    id: 1,
    name: 'Цемент М500 Д0 мешок 50 кг',
    category: categories[0],
    price: 620,
    originalPrice: 680,
    unit: 'мешок',
    images: [
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=400&fit=crop'
    ],
    tags: ['Хит продаж', 'Акция', 'ГОСТ', 'Сертификат'],
    stock: 1240,
    stockUnit: 'мешков',
    rating: 4.8,
    reviewCount: 234,
    shortDescription: 'Высокопрочный портландцемент без минеральных добавок',
    description: 'Цемент М500 Д0 применяется для ответственных строительных работ: фундаменты, несущие конструкции, мостовые сооружения. Соответствует ГОСТ 31108-2016. Идеально подходит для монолитного строительства и производства железобетонных изделий.',
    specifications: {
      'Марка': 'М500',
      'Вес': '50 кг',
      'Прочность': '58 МПа',
      'Срок схватывания': '45 мин',
      'Морозостойкость': 'F100',
      'Артикул': 'CEM-500-D0',
      'Стандарт': 'ГОСТ 31108-2016'
    },
    features: ['Повышенная прочность', 'Быстрое схватывание', 'Морозостойкость', 'Водонепроницаемость', 'Для ответственных конструкций'],
    vendor: {
      id: 1,
      name: 'ЕВРОЦЕМЕНТ',
      rating: 4.9,
      deliveryTime: '1-2 дня'
    },
    shipping: {
      free: true,
      minDays: 1,
      maxDays: 3
    },
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    isNew: true,
    isBestseller: true
  },
  {
    id: 6,
    name: 'Песок строительный речной 50 кг',
    category: categories[0],
    price: 280,
    unit: 'мешок',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop'
    ],
    tags: ['ГОСТ', 'Качество', 'Натуральный'],
    stock: 560,
    stockUnit: 'мешков',
    rating: 4.6,
    reviewCount: 189,
    shortDescription: 'Натуральный речной песок для строительных работ',
    description: 'Очищенный речной песок высокого качества. Применяется для приготовления строительных растворов, бетона и других строительных работ.',
    specifications: {
      'Фракция': '0-5 мм',
      'Вес': '50 кг',
      'Влажность': 'Не более 5%',
      'Артикул': 'SAND-50',
      'Стандарт': 'ГОСТ 8736-2014'
    },
    features: ['Натуральный', 'Очищенный', 'Универсальный', 'Для всех видов работ'],
    vendor: {
      id: 1,
      name: 'ЕВРОЦЕМЕНТ',
      rating: 4.9,
      deliveryTime: '1-2 дня'
    },
    shipping: {
      free: false,
      minDays: 2,
      maxDays: 4
    },
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10',
    isNew: false,
    isBestseller: false
  },
  {
    id: 7,
    name: 'Штукатурка гипсовая универсальная 30 кг',
    category: categories[0],
    price: 420,
    originalPrice: 480,
    unit: 'мешок',
    images: [
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop'
    ],
    tags: ['Акция', 'Универсальная', 'Быстрая'],
    stock: 340,
    stockUnit: 'мешков',
    rating: 4.7,
    reviewCount: 267,
    shortDescription: 'Универсальная гипсовая штукатурка для внутренних работ',
    description: 'Высококачественная гипсовая штукатурка для выравнивания стен и потолков. Легко наносится, быстро сохнет, не дает усадки.',
    specifications: {
      'Вес': '30 кг',
      'Расход': '8-9 кг/м²',
      'Время работы': '30 мин',
      'Артикул': 'STUC-30',
      'Стандарт': 'ГОСТ 31377-2008'
    },
    features: ['Быстрое высыхание', 'Без усадки', 'Легкое нанесение', 'Экологичная'],
    vendor: {
      id: 6,
      name: 'СТРОЙМИКС',
      rating: 4.6,
      deliveryTime: '2-3 дня'
    },
    shipping: {
      free: true,
      minDays: 2,
      maxDays: 3
    },
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20',
    isNew: true,
    isBestseller: true
  },
  {
    id: 8,
    name: 'Шпаклевка финишная полимерная 20 кг',
    category: categories[0],
    price: 680,
    unit: 'мешок',
    images: [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop'
    ],
    tags: ['Финишная', 'Полимерная', 'Белый'],
    stock: 180,
    stockUnit: 'мешков',
    rating: 4.8,
    reviewCount: 145,
    shortDescription: 'Финишная полимерная шпаклевка для идеально ровных поверхностей',
    description: 'Высококачественная финишная шпаклевка на полимерной основе. Создает идеально гладкую поверхность для покраски и оклейки обоями.',
    specifications: {
      'Вес': '20 кг',
      'Расход': '1-1.5 кг/м²',
      'Цвет': 'Белый',
      'Артикул': 'SPAK-20',
      'Стандарт': 'ГОСТ 10277-90'
    },
    features: ['Пластичная', 'Без трещин', 'Гладкая поверхность', 'Быстрое высыхание'],
    vendor: {
      id: 6,
      name: 'СТРОЙМИКС',
      rating: 4.6,
      deliveryTime: '2-3 дня'
    },
    shipping: {
      free: false,
      minDays: 2,
      maxDays: 4
    },
    createdAt: '2024-01-12',
    updatedAt: '2024-01-12',
    isNew: false,
    isBestseller: false
  },
  {
    id: 9,
    name: 'Цемент М400 25 кг',
    category: categories[0],
    price: 320,
    unit: 'мешок',
    images: [
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=400&fit=crop'
    ],
    tags: ['Экономичный', 'Универсальный', 'ГОСТ'],
    stock: 890,
    stockUnit: 'мешков',
    rating: 4.5,
    reviewCount: 312,
    shortDescription: 'Универсальный цемент М400 для большинства строительных работ',
    description: 'Портландцемент М400 подходит для большинства строительных и ремонтных работ. Оптимальное соотношение цена-качество.',
    specifications: {
      'Марка': 'М400',
      'Вес': '25 кг',
      'Прочность': '39.2 МПа',
      'Артикул': 'CEM-400-25',
      'Стандарт': 'ГОСТ 31108-2016'
    },
    features: ['Универсальный', 'Экономичный', 'Надежный', 'Проверенное качество'],
    vendor: {
      id: 1,
      name: 'ЕВРОЦЕМЕНТ',
      rating: 4.9,
      deliveryTime: '1-2 дня'
    },
    shipping: {
      free: true,
      minDays: 1,
      maxDays: 3
    },
    createdAt: '2024-01-08',
    updatedAt: '2024-01-08',
    isNew: false,
    isBestseller: true
  },
  {
    id: 10,
    name: 'Клей для плитки керамической 25 кг',
    category: categories[0],
    price: 520,
    originalPrice: 580,
    unit: 'мешок',
    images: [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop'
    ],
    tags: ['Акция', 'Для плитки', 'Морозостойкий'],
    stock: 210,
    stockUnit: 'мешков',
    rating: 4.9,
    reviewCount: 423,
    shortDescription: 'Высокопрочный клей для керамической плитки',
    description: 'Клей для укладки керамической плитки с повышенной адгезией. Подходит для внутренних и наружных работ, морозостоек.',
    specifications: {
      'Вес': '25 кг',
      'Расход': '3-5 кг/м²',
      'Морозостойкость': 'F50',
      'Артикул': 'KLEY-25',
      'Стандарт': 'ГОСТ 31357-2007'
    },
    features: ['Высокая адгезия', 'Морозостойкий', 'Водостойкий', 'Быстрое схватывание'],
    vendor: {
      id: 6,
      name: 'СТРОЙМИКС',
      rating: 4.6,
      deliveryTime: '2-3 дня'
    },
    shipping: {
      free: true,
      minDays: 2,
      maxDays: 3
    },
    createdAt: '2024-01-22',
    updatedAt: '2024-01-22',
    isNew: true,
    isBestseller: true
  },
  // Кровля (категория 1) - 6 товаров
  {
    id: 11,
    name: 'Металлочерепица Монтеррей RAL 8017 0.5мм',
    category: categories[1],
    price: 890,
    unit: 'м²',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=400&fit=crop'
    ],
    tags: ['Хит продаж', 'Профнастил', 'Долговечный'],
    stock: 580,
    stockUnit: 'м²',
    rating: 4.9,
    reviewCount: 567,
    shortDescription: 'Профилированная металлочерепица с полимерным покрытием',
    description: 'Высококачественная металлочерепица с защитным полимерным покрытием. Стойкая к коррозии и атмосферным воздействиям. Гарантия 20 лет.',
    specifications: {
      'Толщина': '0.5 мм',
      'Ширина': '1180 мм',
      'Цвет': 'RAL 8017 (Коричневый)',
      'Артикул': 'MET-CH-05',
      'Покрытие': 'Полиэстер'
    },
    features: ['Коррозионная стойкость', 'Долговечность', 'Легкий монтаж', 'Защита от шума'],
    vendor: {
      id: 7,
      name: 'МЕТАЛЛПРОФ',
      rating: 4.8,
      deliveryTime: '3-5 дней'
    },
    shipping: {
      free: false,
      minDays: 3,
      maxDays: 5
    },
    createdAt: '2024-01-05',
    updatedAt: '2024-01-05',
    isNew: false,
    isBestseller: true
  },
  {
    id: 12,
    name: 'Профнастил С8 оцинкованный 0.45мм',
    category: categories[1],
    price: 420,
    unit: 'м²',
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop'
    ],
    tags: ['Оцинкованный', 'Универсальный', 'ГОСТ'],
    stock: 1200,
    stockUnit: 'м²',
    rating: 4.7,
    reviewCount: 389,
    shortDescription: 'Оцинкованный профнастил для кровли и фасадов',
    description: 'Универсальный профнастил с оцинкованным покрытием. Применяется для кровли, фасадов, заборов и других строительных конструкций.',
    specifications: {
      'Толщина': '0.45 мм',
      'Профиль': 'С8',
      'Ширина': '1150 мм',
      'Артикул': 'PROF-C8-045',
      'Покрытие': 'Цинк 275 г/м²'
    },
    features: ['Универсальный', 'Коррозионная стойкость', 'Легкий', 'Экономичный'],
    vendor: {
      id: 7,
      name: 'МЕТАЛЛПРОФ',
      rating: 4.8,
      deliveryTime: '3-5 дней'
    },
    shipping: {
      free: false,
      minDays: 3,
      maxDays: 5
    },
    createdAt: '2024-01-03',
    updatedAt: '2024-01-03',
    isNew: false,
    isBestseller: true
  },
  {
    id: 13,
    name: 'Мягкая кровля Технониколь Катепал 1 м²',
    category: categories[1],
    price: 890,
    originalPrice: 980,
    unit: 'м²',
    images: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=400&fit=crop'
    ],
    tags: ['Акция', 'Мягкая кровля', 'Долговечная'],
    stock: 340,
    stockUnit: 'м²',
    rating: 4.8,
    reviewCount: 234,
    shortDescription: 'Битумная черепица для плоских и скатных кровель',
    description: 'Высококачественная мягкая кровля на основе битума и стеклохолста. Отличные гидроизоляционные свойства, простота монтажа.',
    specifications: {
      'Размер': '1000x333 мм',
      'Толщина': '4.5 мм',
      'Вес': '30 кг/м²',
      'Артикул': 'TECH-1',
      'Гарантия': '25 лет'
    },
    features: ['Гидроизоляция', 'Долговечность', 'Простой монтаж', 'Морозостойкость'],
    vendor: {
      id: 8,
      name: 'ТЕХНОНИКОЛЬ',
      rating: 4.9,
      deliveryTime: '4-6 дней'
    },
    shipping: {
      free: true,
      minDays: 4,
      maxDays: 6
    },
    createdAt: '2024-01-25',
    updatedAt: '2024-01-25',
    isNew: true,
    isBestseller: false
  },
  {
    id: 14,
    name: 'Конек металлический 2м',
    category: categories[1],
    price: 580,
    unit: 'шт',
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop'
    ],
    tags: ['Аксессуар', 'Металл', 'Долговечный'],
    stock: 89,
    stockUnit: 'штук',
    rating: 4.6,
    reviewCount: 123,
    shortDescription: 'Металлический конек для металлочерепицы',
    description: 'Конек для соединения скатов кровли. Изготовлен из оцинкованной стали с полимерным покрытием. Подходит для всех видов металлочерепицы.',
    specifications: {
      'Длина': '2 м',
      'Материал': 'Оцинкованная сталь',
      'Покрытие': 'Полиэстер',
      'Артикул': 'KON-M-2'
    },
    features: ['Прочный', 'Коррозионная стойкость', 'Универсальный', 'Легкий монтаж'],
    vendor: {
      id: 7,
      name: 'МЕТАЛЛПРОФ',
      rating: 4.8,
      deliveryTime: '3-5 дней'
    },
    shipping: {
      free: false,
      minDays: 3,
      maxDays: 5
    },
    createdAt: '2024-01-07',
    updatedAt: '2024-01-07',
    isNew: false,
    isBestseller: false
  },
  {
    id: 15,
    name: 'Водосток пластиковый 3м круглый',
    category: categories[1],
    price: 450,
    unit: 'шт',
    images: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=400&fit=crop'
    ],
    tags: ['Пластиковый', 'Легкий', 'Устойчивый'],
    stock: 156,
    stockUnit: 'штук',
    rating: 4.7,
    reviewCount: 289,
    shortDescription: 'Пластиковая водосточная система для кровли',
    description: 'Качественная пластиковая водосточная система. Не ржавеет, не деформируется, легкая в монтаже. Выдерживает перепады температур от -40°C до +60°C.',
    specifications: {
      'Длина': '3 м',
      'Диаметр': '125 мм',
      'Материал': 'ПВХ',
      'Цвет': 'Белый',
      'Артикул': 'VOD-3-125'
    },
    features: ['Морозостойкость', 'Легкий', 'Простой монтаж', 'Долговечный'],
    vendor: {
      id: 8,
      name: 'ТЕХНОНИКОЛЬ',
      rating: 4.9,
      deliveryTime: '4-6 дней'
    },
    shipping: {
      free: true,
      minDays: 2,
      maxDays: 4
    },
    createdAt: '2024-01-11',
    updatedAt: '2024-01-11',
    isNew: false,
    isBestseller: true
  },
  {
    id: 16,
    name: 'Ендова металлическая 2м',
    category: categories[1],
    price: 620,
    unit: 'шт',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&h=400&fit=crop'
    ],
    tags: ['Металл', 'Защита', 'Надежная'],
    stock: 78,
    stockUnit: 'штук',
    rating: 4.8,
    reviewCount: 156,
    shortDescription: 'Металлическая ендова для внутренних углов кровли',
    description: 'Ендова для защиты внутренних углов кровли от протечек. Изготовлена из оцинкованной стали с полимерным покрытием.',
    specifications: {
      'Длина': '2 м',
      'Материал': 'Оцинкованная сталь',
      'Покрытие': 'Полиэстер',
      'Артикул': 'END-2'
    },
    features: ['Защита от протечек', 'Прочная', 'Коррозионная стойкость', 'Легкий монтаж'],
    vendor: {
      id: 7,
      name: 'МЕТАЛЛПРОФ',
      rating: 4.8,
      deliveryTime: '3-5 дней'
    },
    shipping: {
      free: false,
      minDays: 3,
      maxDays: 5
    },
    createdAt: '2024-01-09',
    updatedAt: '2024-01-09',
    isNew: false,
    isBestseller: false
  },
  // Теплоизоляция (категория 3) - 7 товаров
  {
    id: 17,
    name: 'Минеральная вата 100мм Rockwool',
    category: categories[2],
    price: 3200,
    originalPrice: 3800,
    unit: 'упаковка',
    images: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1566489564591-6e80e54d4c2a?w=600&h=400&fit=crop'
    ],
    tags: ['Теплоизоляция', 'Экологичный', 'Огнестойкий', 'Акция'],
    stock: 45,
    stockUnit: 'упаковок',
    rating: 4.7,
    reviewCount: 156,
    shortDescription: 'Каменная вата для утепления фасадов и кровель',
    description: 'Высококачественная минеральная вата для профессионального утепления. Отличные тепло- и звукоизоляционные свойства.',
    specifications: {
      'Толщина': '100 мм',
      'Размер': '1000x600 мм',
      'Плотность': '35 кг/м³',
      'Теплопроводность': '0.036 Вт/мК',
      'Артикул': 'MW-100-RW'
    },
    features: ['Огнестойкость', 'Звукоизоляция', 'Экологичность', 'Долговечность'],
    vendor: {
      id: 4,
      name: 'ROCKWOOL',
      rating: 4.8,
      deliveryTime: '3-5 дней'
    },
    shipping: {
      free: true,
      minDays: 3,
      maxDays: 5
    },
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20',
    isNew: true,
    isBestseller: false
  },
  {
    id: 18,
    name: 'Пенополистирол ПСБ-С-25 50мм',
    category: categories[2],
    price: 280,
    unit: 'м²',
    images: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1566489564591-6e80e54d4c2a?w=600&h=400&fit=crop'
    ],
    tags: ['Пенопласт', 'Легкий', 'Экономичный'],
    stock: 890,
    stockUnit: 'м²',
    rating: 4.5,
    reviewCount: 267,
    shortDescription: 'Экструдированный пенополистирол для утепления',
    description: 'Экструдированный пенополистирол для утепления стен, полов и кровель. Легкий, прочный, с низкой теплопроводностью.',
    specifications: {
      'Толщина': '50 мм',
      'Размер': '1000x500 мм',
      'Плотность': '25 кг/м³',
      'Теплопроводность': '0.037 Вт/мК',
      'Артикул': 'PPS-25-50'
    },
    features: ['Легкий', 'Влагостойкий', 'Экономичный', 'Легкий монтаж'],
    vendor: {
      id: 9,
      name: 'ТЕПЛОИЗОЛЯЦИЯ ПРО',
      rating: 4.6,
      deliveryTime: '2-4 дня'
    },
    shipping: {
      free: false,
      minDays: 2,
      maxDays: 4
    },
    createdAt: '2024-01-16',
    updatedAt: '2024-01-16',
    isNew: false,
    isBestseller: true
  },
  {
    id: 19,
    name: 'Пенополиуретан напыляемый 1 м²',
    category: categories[2],
    price: 450,
    unit: 'м²',
    images: [
      'https://images.unsplash.com/photo-1566489564591-6e80e54d4c2a?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop'
    ],
    tags: ['Напыляемый', 'Современный', 'Эффективный'],
    stock: 156,
    stockUnit: 'м²',
    rating: 4.8,
    reviewCount: 89,
    shortDescription: 'Напыляемый пенополиуретан для профессионального утепления',
    description: 'Напыляемый пенополиуретан для создания бесшовного теплоизоляционного слоя. Высокая эффективность утепления.',
    specifications: {
      'Толщина нанесения': '50-100 мм',
      'Расход': '1 кг/м² (50мм)',
      'Теплопроводность': '0.023 Вт/мК',
      'Артикул': 'PU-SPRAY-1'
    },
    features: ['Бесшовное покрытие', 'Высокая эффективность', 'Быстрое нанесение', 'Долговечность'],
    vendor: {
      id: 9,
      name: 'ТЕПЛОИЗОЛЯЦИЯ ПРО',
      rating: 4.6,
      deliveryTime: '2-4 дня'
    },
    shipping: {
      free: true,
      minDays: 2,
      maxDays: 4
    },
    createdAt: '2024-01-23',
    updatedAt: '2024-01-23',
    isNew: true,
    isBestseller: false
  },
  {
    id: 20,
    name: 'Пароизоляция Изоспан A 75м²',
    category: categories[2],
    price: 1200,
    originalPrice: 1400,
    unit: 'рулон',
    images: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1566489564591-6e80e54d4c2a?w=600&h=400&fit=crop'
    ],
    tags: ['Акция', 'Пароизоляция', 'Защита'],
    stock: 67,
    stockUnit: 'рулонов',
    rating: 4.7,
    reviewCount: 234,
    shortDescription: 'Пароизоляционная мембрана для защиты утеплителя',
    description: 'Пароизоляционная мембрана для защиты утеплителя от влаги. Обеспечивает эффективную вентиляцию и защиту.',
    specifications: {
      'Площадь': '75 м²',
      'Ширина': '1.5 м',
      'Материал': 'Полипропилен',
      'Артикул': 'IZO-A-75'
    },
    features: ['Влагостойкость', 'Паропроницаемость', 'Прочность', 'Долговечность'],
    vendor: {
      id: 10,
      name: 'ИЗОСПАН',
      rating: 4.7,
      deliveryTime: '3-5 дней'
    },
    shipping: {
      free: true,
      minDays: 3,
      maxDays: 5
    },
    createdAt: '2024-01-19',
    updatedAt: '2024-01-19',
    isNew: false,
    isBestseller: true
  },
  {
    id: 21,
    name: 'Эковата целлюлозная 15 кг',
    category: categories[2],
    price: 890,
    unit: 'мешок',
    images: [
      'https://images.unsplash.com/photo-1566489564591-6e80e54d4c2a?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop'
    ],
    tags: ['Экологичная', 'Целлюлоза', 'Натуральная'],
    stock: 124,
    stockUnit: 'мешков',
    rating: 4.6,
    reviewCount: 178,
    shortDescription: 'Экологичный утеплитель из целлюлозы',
    description: 'Экологичный утеплитель из обработанной целлюлозы. Натуральный материал с отличными теплоизоляционными свойствами.',
    specifications: {
      'Вес': '15 кг',
      'Объем': '0.2 м³',
      'Плотность': '40-50 кг/м³',
      'Теплопроводность': '0.038 Вт/мК',
      'Артикул': 'ECO-15'
    },
    features: ['Экологичность', 'Антисептическая обработка', 'Огнестойкость', 'Звукоизоляция'],
    vendor: {
      id: 9,
      name: 'ТЕПЛОИЗОЛЯЦИЯ ПРО',
      rating: 4.6,
      deliveryTime: '2-4 дня'
    },
    shipping: {
      free: false,
      minDays: 2,
      maxDays: 4
    },
    createdAt: '2024-01-11',
    updatedAt: '2024-01-11',
    isNew: false,
    isBestseller: false
  },
  {
    id: 22,
    name: 'Базальтовая вата 50мм ТехноНИКОЛЬ',
    category: categories[2],
    price: 1800,
    unit: 'упаковка',
    images: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1566489564591-6e80e54d4c2a?w=600&h=400&fit=crop'
    ],
    tags: ['Базальт', 'Огнестойкий', 'Долговечный'],
    stock: 89,
    stockUnit: 'упаковок',
    rating: 4.9,
    reviewCount: 312,
    shortDescription: 'Базальтовая вата для профессионального утепления',
    description: 'Высококачественная базальтовая вата для утепления стен, кровель и перекрытий. Отличные тепло- и звукоизоляционные свойства.',
    specifications: {
      'Толщина': '50 мм',
      'Размер': '1200x600 мм',
      'Плотность': '45 кг/м³',
      'Теплопроводность': '0.035 Вт/мК',
      'Артикул': 'BAS-50-TN'
    },
    features: ['Огнестойкость', 'Звукоизоляция', 'Долговечность', 'Экологичность'],
    vendor: {
      id: 8,
      name: 'ТЕХНОНИКОЛЬ',
      rating: 4.9,
      deliveryTime: '4-6 дней'
    },
    shipping: {
      free: true,
      minDays: 3,
      maxDays: 5
    },
    createdAt: '2024-01-17',
    updatedAt: '2024-01-17',
    isNew: false,
    isBestseller: true
  },
  {
    id: 23,
    name: 'Фольгированный утеплитель 10мм 15м²',
    category: categories[2],
    price: 2400,
    originalPrice: 2800,
    unit: 'рулон',
    images: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1566489564591-6e80e54d4c2a?w=600&h=400&fit=crop'
    ],
    tags: ['Акция', 'Фольга', 'Отражающий'],
    stock: 45,
    stockUnit: 'рулонов',
    rating: 4.8,
    reviewCount: 145,
    shortDescription: 'Фольгированный утеплитель с отражающим слоем',
    description: 'Фольгированный утеплитель для эффективного утепления. Отражающий слой увеличивает эффективность теплоизоляции.',
    specifications: {
      'Толщина': '10 мм',
      'Площадь': '15 м²',
      'Ширина': '1.2 м',
      'Артикул': 'FOIL-10-15'
    },
    features: ['Отражающий слой', 'Эффективное утепление', 'Влагостойкость', 'Легкий монтаж'],
    vendor: {
      id: 8,
      name: 'ТЕХНОНИКОЛЬ',
      rating: 4.9,
      deliveryTime: '4-6 дней'
    },
    shipping: {
      free: true,
      minDays: 3,
      maxDays: 5
    },
    createdAt: '2024-01-21',
    updatedAt: '2024-01-21',
    isNew: true,
    isBestseller: true
  },
  // Отделка (категория 4) - 7 товаров
  {
    id: 24,
    name: 'Гипсокартон Кнауф 12.5мм влагостойкий',
    category: categories[3],
    price: 450,
    unit: 'лист',
    images: [
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop'
    ],
    tags: ['Влагостойкий', 'Популярное', 'ГКЛ', 'Евростандарт'],
    stock: 240,
    stockUnit: 'листов',
    rating: 4.6,
    reviewCount: 189,
    shortDescription: 'Влагостойкий гипсокартон для ванных комнат и кухонь',
    description: 'Гипсокартон Кнауф с повышенной стойкостью к влажности. Идеален для помещений с повышенной влажностью. Сердцевина из гипса с добавками повышающими влагостойкость.',
    specifications: {
      'Размер': '1200х2500 мм',
      'Толщина': '12.5 мм',
      'Вес': '28 кг',
      'Тип': 'Влагостойкий',
      'Цвет': 'Зеленый',
      'Артикул': 'GKL-125-G'
    },
    features: ['Влагостойкость', 'Огнестойкость', 'Экологичность', 'Легкий монтаж'],
    vendor: {
      id: 2,
      name: 'KNAUF',
      rating: 4.8,
      deliveryTime: '2-4 дня'
    },
    shipping: {
      free: false,
      minDays: 2,
      maxDays: 5
    },
    createdAt: '2024-01-14',
    updatedAt: '2024-01-14',
    isNew: false,
    isBestseller: true
  },
  {
    id: 25,
    name: 'Краска акриловая белая 15л',
    category: categories[3],
    price: 3200,
    originalPrice: 3600,
    unit: 'банка',
    images: [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop'
    ],
    tags: ['Акция', 'Акриловая', 'Белая'],
    stock: 78,
    stockUnit: 'банок',
    rating: 4.7,
    reviewCount: 267,
    shortDescription: 'Акриловая краска для внутренних работ',
    description: 'Высококачественная акриловая краска для внутренних работ. Подходит для стен и потолков, легко наносится, быстро сохнет.',
    specifications: {
      'Объем': '15 л',
      'Расход': '8-10 м²/л',
      'Цвет': 'Белый',
      'Артикул': 'PAINT-ACR-15'
    },
    features: ['Без запаха', 'Быстрое высыхание', 'Моющаяся', 'Экологичная'],
    vendor: {
      id: 11,
      name: 'ТИККУРИЛА',
      rating: 4.8,
      deliveryTime: '2-3 дня'
    },
    shipping: {
      free: true,
      minDays: 2,
      maxDays: 3
    },
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20',
    isNew: true,
    isBestseller: true
  },
  {
    id: 26,
    name: 'Обои флизелиновые 10м',
    category: categories[3],
    price: 850,
    unit: 'рулон',
    images: [
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop'
    ],
    tags: ['Флизелиновые', 'Качество', 'Долговечные'],
    stock: 156,
    stockUnit: 'рулонов',
    rating: 4.6,
    reviewCount: 234,
    shortDescription: 'Флизелиновые обои для стен',
    description: 'Высококачественные флизелиновые обои для отделки стен. Легко клеятся, не дают усадки, долговечные.',
    specifications: {
      'Длина': '10 м',
      'Ширина': '0.53 м',
      'Материал': 'Флизелин',
      'Артикул': 'WP-FL-10'
    },
    features: ['Легкий монтаж', 'Не дают усадки', 'Моющиеся', 'Долговечность'],
    vendor: {
      id: 12,
      name: 'ERISMANN',
      rating: 4.7,
      deliveryTime: '3-5 дней'
    },
    shipping: {
      free: false,
      minDays: 3,
      maxDays: 5
    },
    createdAt: '2024-01-12',
    updatedAt: '2024-01-12',
    isNew: false,
    isBestseller: false
  },
  {
    id: 27,
    name: 'Плитка керамическая 30x30 см',
    category: categories[3],
    price: 420,
    unit: 'м²',
    images: [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop'
    ],
    tags: ['Керамика', 'Универсальная', 'Прочная'],
    stock: 890,
    stockUnit: 'м²',
    rating: 4.8,
    reviewCount: 456,
    shortDescription: 'Керамическая плитка для стен и пола',
    description: 'Качественная керамическая плитка для облицовки стен и пола. Подходит для ванных комнат, кухонь, прихожих.',
    specifications: {
      'Размер': '30x30 см',
      'Толщина': '8 мм',
      'Поверхность': 'Глянцевая',
      'Артикул': 'TILE-30-30'
    },
    features: ['Влагостойкость', 'Износостойкость', 'Легкий уход', 'Долговечность'],
    vendor: {
      id: 13,
      name: 'KERAMA MARAZZI',
      rating: 4.9,
      deliveryTime: '4-6 дней'
    },
    shipping: {
      free: false,
      minDays: 4,
      maxDays: 6
    },
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10',
    isNew: false,
    isBestseller: true
  },
  {
    id: 28,
    name: 'Декоративная штукатурка 20кг',
    category: categories[3],
    price: 1800,
    unit: 'мешок',
    images: [
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop'
    ],
    tags: ['Декоративная', 'Премиум', 'Современная'],
    stock: 67,
    stockUnit: 'мешков',
    rating: 4.9,
    reviewCount: 123,
    shortDescription: 'Декоративная штукатурка для создания фактурных поверхностей',
    description: 'Высококачественная декоративная штукатурка для создания уникальных фактурных поверхностей. Подходит для внутренней отделки.',
    specifications: {
      'Вес': '20 кг',
      'Расход': '1.5-2 кг/м²',
      'Фактура': 'Короед',
      'Артикул': 'DECOR-20'
    },
    features: ['Фактурная поверхность', 'Влагостойкость', 'Долговечность', 'Экологичность'],
    vendor: {
      id: 11,
      name: 'ТИККУРИЛА',
      rating: 4.8,
      deliveryTime: '2-3 дня'
    },
    shipping: {
      free: true,
      minDays: 2,
      maxDays: 3
    },
    createdAt: '2024-01-24',
    updatedAt: '2024-01-24',
    isNew: true,
    isBestseller: false
  },
  {
    id: 29,
    name: 'Ламинат 32 класс 2м²',
    category: categories[3],
    price: 650,
    unit: 'упаковка',
    images: [
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop'
    ],
    tags: ['Ламинат', 'Износостойкий', 'Качество'],
    stock: 234,
    stockUnit: 'упаковок',
    rating: 4.7,
    reviewCount: 389,
    shortDescription: 'Ламинированное напольное покрытие 32 класса',
    description: 'Высококачественное ламинированное напольное покрытие 32 класса износостойкости. Подходит для жилых помещений.',
    specifications: {
      'Площадь': '2 м²',
      'Толщина': '8 мм',
      'Класс': '32',
      'Артикул': 'LAM-32-8'
    },
    features: ['Износостойкость', 'Влагостойкость', 'Легкий монтаж', 'Долговечность'],
    vendor: {
      id: 14,
      name: 'QUICK STEP',
      rating: 4.8,
      deliveryTime: '3-5 дней'
    },
    shipping: {
      free: true,
      minDays: 3,
      maxDays: 5
    },
    createdAt: '2024-01-13',
    updatedAt: '2024-01-13',
    isNew: false,
    isBestseller: true
  },
  {
    id: 30,
    name: 'Плинтус МДФ белый 2.5м',
    category: categories[3],
    price: 180,
    unit: 'шт',
    images: [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop'
    ],
    tags: ['Плинтус', 'МДФ', 'Белый'],
    stock: 567,
    stockUnit: 'штук',
    rating: 4.5,
    reviewCount: 267,
    shortDescription: 'Плинтус МДФ для отделки пола',
    description: 'Качественный плинтус из МДФ для отделки пола. Легко монтируется, устойчив к влаге.',
    specifications: {
      'Длина': '2.5 м',
      'Высота': '6 см',
      'Материал': 'МДФ',
      'Цвет': 'Белый',
      'Артикул': 'PLINTH-MDF-25'
    },
    features: ['Легкий монтаж', 'Влагостойкость', 'Эстетичный вид', 'Долговечность'],
    vendor: {
      id: 12,
      name: 'ERISMANN',
      rating: 4.7,
      deliveryTime: '3-5 дней'
    },
    shipping: {
      free: false,
      minDays: 2,
      maxDays: 4
    },
    createdAt: '2024-01-09',
    updatedAt: '2024-01-09',
    isNew: false,
    isBestseller: false
  },
  // Арматура (категория 5) - 7 товаров
  {
    id: 31,
    name: 'Арматура А500С 12мм',
    category: categories[4],
    price: 85,
    unit: 'метр',
    images: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop'
    ],
    tags: ['ГОСТ', 'Сертификат', 'Металлопрокат', 'Прочность'],
    stock: 1800,
    stockUnit: 'метров',
    rating: 4.9,
    reviewCount: 312,
    shortDescription: 'Арматура периодического профиля для железобетонных конструкций',
    description: 'Арматура класса А500С диаметром 12мм для армирования железобетонных конструкций. Высокая прочность и пластичность. Подходит для сварки.',
    specifications: {
      'Диаметр': '12 мм',
      'Класс': 'А500С',
      'Длина': '11.7 м',
      'Вес': '0.888 кг/м',
      'Стандарт': 'ГОСТ 52544',
      'Артикул': 'ARM-12-500'
    },
    features: ['Высокая прочность', 'Свариваемость', 'Гибкость', 'Коррозионная стойкость'],
    vendor: {
      id: 3,
      name: 'МЕТАЛЛПРОКАТ',
      rating: 4.7,
      deliveryTime: '1-3 дня'
    },
    shipping: {
      free: true,
      minDays: 1,
      maxDays: 2
    },
    createdAt: '2024-01-13',
    updatedAt: '2024-01-13',
    isNew: false,
    isBestseller: true
  },
  {
    id: 32,
    name: 'Арматура А500С 14мм',
    category: categories[4],
    price: 110,
    unit: 'метр',
    images: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop'
    ],
    tags: ['ГОСТ', 'Прочность', 'Толстая'],
    stock: 1200,
    stockUnit: 'метров',
    rating: 4.8,
    reviewCount: 245,
    shortDescription: 'Арматура диаметром 14мм для несущих конструкций',
    description: 'Арматура класса А500С диаметром 14мм для армирования несущих железобетонных конструкций. Повышенная прочность.',
    specifications: {
      'Диаметр': '14 мм',
      'Класс': 'А500С',
      'Длина': '11.7 м',
      'Вес': '1.21 кг/м',
      'Стандарт': 'ГОСТ 52544',
      'Артикул': 'ARM-14-500'
    },
    features: ['Высокая прочность', 'Для несущих конструкций', 'Свариваемость', 'Гибкость'],
    vendor: {
      id: 3,
      name: 'МЕТАЛЛПРОКАТ',
      rating: 4.7,
      deliveryTime: '1-3 дня'
    },
    shipping: {
      free: true,
      minDays: 1,
      maxDays: 2
    },
    createdAt: '2024-01-11',
    updatedAt: '2024-01-11',
    isNew: false,
    isBestseller: true
  },
  {
    id: 33,
    name: 'Сетка кладочная 50x50x3мм 1м²',
    category: categories[4],
    price: 85,
    unit: 'м²',
    images: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop'
    ],
    tags: ['Сетка', 'Кладочная', 'Усиление'],
    stock: 890,
    stockUnit: 'м²',
    rating: 4.6,
    reviewCount: 178,
    shortDescription: 'Кладочная сетка для армирования кирпичной кладки',
    description: 'Кладочная сетка для армирования кирпичной кладки. Увеличивает прочность и предотвращает трещины.',
    specifications: {
      'Ячейка': '50x50 мм',
      'Диаметр проволоки': '3 мм',
      'Размер': '1 м²',
      'Артикул': 'MESH-50-3'
    },
    features: ['Усиление кладки', 'Предотвращение трещин', 'Прочность', 'Легкий монтаж'],
    vendor: {
      id: 3,
      name: 'МЕТАЛЛПРОКАТ',
      rating: 4.7,
      deliveryTime: '1-3 дня'
    },
    shipping: {
      free: false,
      minDays: 2,
      maxDays: 4
    },
    createdAt: '2024-01-08',
    updatedAt: '2024-01-08',
    isNew: false,
    isBestseller: false
  },
  {
    id: 34,
    name: 'Проволока вязальная 1.2мм 25кг',
    category: categories[4],
    price: 450,
    unit: 'бухта',
    images: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop'
    ],
    tags: ['Проволока', 'Вязальная', 'Универсальная'],
    stock: 145,
    stockUnit: 'бухт',
    rating: 4.7,
    reviewCount: 189,
    shortDescription: 'Вязальная проволока для арматуры',
    description: 'Вязальная проволока для соединения арматуры. Подходит для армирования железобетонных конструкций.',
    specifications: {
      'Диаметр': '1.2 мм',
      'Вес': '25 кг',
      'Материал': 'Сталь',
      'Артикул': 'WIRE-12-25'
    },
    features: ['Гибкость', 'Прочность', 'Универсальность', 'Легкая работа'],
    vendor: {
      id: 3,
      name: 'МЕТАЛЛПРОКАТ',
      rating: 4.7,
      deliveryTime: '1-3 дня'
    },
    shipping: {
      free: true,
      minDays: 1,
      maxDays: 2
    },
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    isNew: false,
    isBestseller: true
  },
  {
    id: 35,
    name: 'Сетка штукатурная фасадная 1м²',
    category: categories[4],
    price: 120,
    unit: 'м²',
    images: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop'
    ],
    tags: ['Сетка', 'Фасадная', 'Штукатурная'],
    stock: 567,
    stockUnit: 'м²',
    rating: 4.6,
    reviewCount: 234,
    shortDescription: 'Фасадная сетка для армирования штукатурки',
    description: 'Фасадная сетка для армирования штукатурного слоя. Предотвращает трещины и повышает прочность покрытия.',
    specifications: {
      'Ячейка': '5x5 мм',
      'Материал': 'Стекловолокно',
      'Размер': '1 м²',
      'Артикул': 'MESH-FAC-5'
    },
    features: ['Усиление штукатурки', 'Предотвращение трещин', 'Щелочестойкость', 'Долговечность'],
    vendor: {
      id: 15,
      name: 'ЦЕМЕНТ ПРО',
      rating: 4.6,
      deliveryTime: '2-4 дня'
    },
    shipping: {
      free: false,
      minDays: 2,
      maxDays: 4
    },
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10',
    isNew: false,
    isBestseller: false
  },
  {
    id: 36,
    name: 'Хомут пластиковый для арматуры 100шт',
    category: categories[4],
    price: 450,
    unit: 'упаковка',
    images: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop'
    ],
    tags: ['Хомут', 'Пластиковый', 'Фиксатор'],
    stock: 234,
    stockUnit: 'упаковок',
    rating: 4.7,
    reviewCount: 156,
    shortDescription: 'Пластиковые хомуты для фиксации арматуры',
    description: 'Пластиковые хомуты для фиксации арматуры при армировании. Легко устанавливаются, обеспечивают надежную фиксацию.',
    specifications: {
      'Диаметр': '6-12 мм',
      'Количество': '100 шт',
      'Материал': 'Пластик',
      'Артикул': 'CLAMP-PL-100'
    },
    features: ['Быстрый монтаж', 'Надежная фиксация', 'Коррозионная стойкость', 'Универсальность'],
    vendor: {
      id: 3,
      name: 'МЕТАЛЛПРОКАТ',
      rating: 4.7,
      deliveryTime: '1-3 дня'
    },
    shipping: {
      free: true,
      minDays: 1,
      maxDays: 2
    },
    createdAt: '2024-01-18',
    updatedAt: '2024-01-18',
    isNew: true,
    isBestseller: false
  },
  {
    id: 37,
    name: 'Арматура композитная стеклопластиковая 8мм',
    category: categories[4],
    price: 65,
    unit: 'метр',
    images: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop'
    ],
    tags: ['Композитная', 'Стеклопластик', 'Современная'],
    stock: 890,
    stockUnit: 'метров',
    rating: 4.8,
    reviewCount: 189,
    shortDescription: 'Композитная арматура из стеклопластика',
    description: 'Современная композитная арматура из стеклопластика. Не ржавеет, легкая, прочная. Альтернатива стальной арматуре.',
    specifications: {
      'Диаметр': '8 мм',
      'Материал': 'Стеклопластик',
      'Длина': '12 м',
      'Вес': '0.045 кг/м',
      'Артикул': 'ARM-COMP-8'
    },
    features: ['Коррозионная стойкость', 'Легкий вес', 'Высокая прочность', 'Долговечность'],
    vendor: {
      id: 3,
      name: 'МЕТАЛЛПРОКАТ',
      rating: 4.7,
      deliveryTime: '1-3 дня'
    },
    shipping: {
      free: true,
      minDays: 1,
      maxDays: 2
    },
    createdAt: '2024-01-22',
    updatedAt: '2024-01-22',
    isNew: true,
    isBestseller: true
  },
  // Инструменты (категория 6) - продолжаю дальше
  {
    id: 38,
    name: 'Перфоратор Makita HR2470',
    category: categories[5],
    price: 18900,
    originalPrice: 21000,
    unit: 'шт',
    images: [
      'https://images.unsplash.com/photo-1504148450048-0c3fa3b2562f?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop'
    ],
    tags: ['Профессиональный', 'Япония', 'Надежность', 'Гарантия'],
    stock: 8,
    stockUnit: 'штук',
    rating: 4.9,
    reviewCount: 89,
    shortDescription: 'Трехрежимный перфоратор для профессионального использования',
    description: 'Мощный перфоратор с системой антивибрации. Идеален для интенсивных строительных работ.',
    specifications: {
      'Мощность': '780 Вт',
      'Энергия удара': '2.7 Дж',
      'Режимы': '3',
      'Вес': '6.3 кг',
      'Артикул': 'PERF-MAK-2470'
    },
    features: ['Антивибрация', 'Три режима работы', 'Быстрозажимной патрон', 'Эргономичная рукоятка'],
    vendor: {
      id: 5,
      name: 'MAKITA',
      rating: 4.9,
      deliveryTime: '1-2 дня'
    },
    shipping: {
      free: true,
      minDays: 1,
      maxDays: 2
    },
    createdAt: '2024-01-18',
    updatedAt: '2024-01-18',
    isNew: false,
    isBestseller: true
  }
]

const banners = [
  {
    id: 1,
    title: 'Распродажа недели',
    subtitle: 'Скидки до 40% на кровельные материалы',
    image: 'https://images.unsplash.com/photo-1566489564591-6e80e54d4c2a?auto=format&fit=crop&w=1200&h=400&q=80',
    buttonText: 'Смотреть акцию',
    theme: 'primary'
  },
  {
    id: 2,
    title: 'Бесплатная доставка',
    subtitle: 'При заказе от 50 000 ₽',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&h=400&q=80',
    buttonText: 'Условия доставки',
    theme: 'success'
  },
  {
    id: 3,
    title: 'Новинки сезона',
    subtitle: 'Современные решения для строительства',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&h=400&q=80',
    buttonText: 'Изучить новинки',
    theme: 'info'
  }
]

const features = [
  {
    icon: '🚚',
    title: 'Быстрая доставка',
    description: 'По всей России от 1 дня'
  },
  {
    icon: '🏭',
    title: 'Прямые поставки',
    description: 'От производителей без посредников'
  },
  {
    icon: '💎',
    title: 'Гарантия качества',
    description: 'Все товары сертифицированы'
  },
  {
    icon: '💰',
    title: 'Выгодные цены',
    description: 'Оптовые цены для всех'
  }
]

// ========== КОМПОНЕНТ ==========
function App() {
  const [selectedCategory, setSelectedCategory] = useState<number | 'all'>('all')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000])
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'price' | 'rating' | 'name' | 'newest'>('newest')
  const [quickFilters, setQuickFilters] = useState<{
    bestsellers: boolean
    newProducts: boolean
    freeShipping: boolean
    inStock: boolean
    withDiscount: boolean
  }>({
    bestsellers: false,
    newProducts: false,
    freeShipping: false,
    inStock: false,
    withDiscount: false
  })
  const [cart, setCart] = useState<CartItem[]>([])
  const [viewedProducts, setViewedProducts] = useState<number[]>([])
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [visibleProductsCount, setVisibleProductsCount] = useState(6)

  // Загрузка из localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('construction-cart')
    const savedViewed = localStorage.getItem('construction-viewed')
    
    if (savedCart) setCart(JSON.parse(savedCart))
    if (savedViewed) setViewedProducts(JSON.parse(savedViewed))
  }, [])

  // Сохранение в localStorage
  useEffect(() => {
    localStorage.setItem('construction-cart', JSON.stringify(cart))
    localStorage.setItem('construction-viewed', JSON.stringify(viewedProducts))
  }, [cart, viewedProducts])

  // Сброс счетчика видимых товаров при изменении фильтров
  useEffect(() => {
    setVisibleProductsCount(6)
  }, [selectedCategory, priceRange, searchQuery, sortBy, quickFilters])

  // Фильтрация и сортировка
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const categoryMatch = selectedCategory === 'all' || product.category.id === selectedCategory
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1]
      const searchMatch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      
      // Быстрые фильтры
      const bestsellerMatch = !quickFilters.bestsellers || product.isBestseller
      const newMatch = !quickFilters.newProducts || product.isNew
      const freeShippingMatch = !quickFilters.freeShipping || product.shipping.free
      const inStockMatch = !quickFilters.inStock || product.stock > 0
      const discountMatch = !quickFilters.withDiscount || (product.originalPrice && product.originalPrice > product.price)
      
      return categoryMatch && priceMatch && searchMatch && bestsellerMatch && newMatch && 
             freeShippingMatch && inStockMatch && discountMatch
    })

    // Сортировка
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price': return a.price - b.price
        case 'rating': return b.rating - a.rating
        case 'name': return a.name.localeCompare(b.name)
        case 'newest': return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        default: return 0
      }
    })

    return filtered
  }, [selectedCategory, priceRange, searchQuery, sortBy, quickFilters])
  
  // Обработчик быстрых фильтров
  const toggleQuickFilter = (filter: keyof typeof quickFilters) => {
    setQuickFilters(prev => ({
      ...prev,
      [filter]: !prev[filter]
    }))
  }

  // Корзина
  const addToCart = (productId: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId)
      if (existing) {
        return prev.map(item => 
          item.productId === productId 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { productId, quantity: 1, addedAt: new Date().toISOString() }]
    })
  }

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.productId !== productId))
  }

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productId)
      return
    }
    setCart(prev => prev.map(item => 
      item.productId === productId ? { ...item, quantity } : item
    ))
  }

  const cartItems = useMemo(() => {
    return cart.map(item => {
      const product = products.find(p => p.id === item.productId)!
      return { ...item, product }
    })
  }, [cart])

  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0)
  }, [cartItems])

  // Просмотренные товары
  const addToViewed = (productId: number) => {
    setViewedProducts(prev => {
      const filtered = prev.filter(id => id !== productId)
      return [productId, ...filtered].slice(0, 10)
    })
  }

  // Открытие модалки товара
  const openProductModal = (product: Product) => {
    setActiveProduct(product)
    setActiveImageIndex(0)
    addToViewed(product.id)
  }

  const clearCart = () => {
    setCart([])
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header__top">
            <div className="logo">
              <h1>СтройСайт</h1>
              <span>Оптово-розничные поставки</span>
            </div>
            
            <div className="header__search">
              <input
                type="text"
                placeholder="Поиск материалов, брендов, артикулов..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="search-btn">🔍</button>
            </div>

            <div className="header__actions">
              <button className="action-btn">
                <span>📞</span>
                <span>Заказать звонок</span>
              </button>
              <button className="action-btn">
                <span>👤</span>
                <span>Кабинет</span>
              </button>
              <button className="action-btn cart-btn" onClick={() => setIsCartOpen(true)}>
                <span>🛒</span>
                <span>Корзина ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</span>
              </button>
              <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                ☰
              </button>
            </div>
          </div>

          <nav className={`header__nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <button 
              className={selectedCategory === 'all' ? 'nav-btn active' : 'nav-btn'}
              onClick={() => {
                setSelectedCategory('all')
                setMobileMenuOpen(false)
              }}
            >
              Все товары
            </button>
            {categories.map(category => (
              <button
                key={category.id}
                className={selectedCategory === category.id ? 'nav-btn active' : 'nav-btn'}
                onClick={() => {
                  setSelectedCategory(category.id)
                  setMobileMenuOpen(false)
                }}
              >
                {category.name}
                <span className="nav-count">{category.productCount}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="container">
          <div className="banner-grid">
            {banners.map(banner => (
              <div key={banner.id} className={`banner banner--${banner.theme}`}>
                <img src={banner.image} alt={banner.title} />
                <div className="banner__content">
                  <h3>{banner.title}</h3>
                  <p>{banner.subtitle}</p>
                  <button className="btn btn--white">{banner.buttonText}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="quick-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat">
              <strong>20 000+</strong>
              <span>позиций в каталоге</span>
            </div>
            <div className="stat">
              <strong>14</strong>
              <span>складов по России</span>
            </div>
            <div className="stat">
              <strong>24/7</strong>
              <span>доставка и поддержка</span>
            </div>
            <div className="stat">
              <strong>4 800+</strong>
              <span>постоянных клиентов</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main">
        <div className="container">
          <div className="layout">
            {/* Sidebar */}
            <aside className="sidebar">
              <div className="filter-group">
                <h3>Категории</h3>
                <div className="category-filters">
                  <button 
                    className={selectedCategory === 'all' ? 'category-filter active' : 'category-filter'}
                    onClick={() => setSelectedCategory('all')}
                  >
                    Все категории
                    <span>{products.length}</span>
                  </button>
                  {categories.map(category => (
                    <button
                      key={category.id}
                      className={selectedCategory === category.id ? 'category-filter active' : 'category-filter'}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      {category.name}
                      <span>{category.productCount}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <h3>Цена, ₽</h3>
                <div className="price-range">
                  <div className="price-inputs">
                    <div className="price-input-wrapper">
                      <label>От</label>
                      <input
                        type="number"
                        placeholder="0"
                        min="0"
                        max="50000"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Math.max(0, Math.min(+e.target.value, priceRange[1])), priceRange[1]])}
                      />
                    </div>
                    <span className="price-separator">—</span>
                    <div className="price-input-wrapper">
                      <label>До</label>
                      <input
                        type="number"
                        placeholder="50000"
                        min="0"
                        max="50000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Math.min(50000, Math.max(+e.target.value, priceRange[0]))])}
                      />
                    </div>
                  </div>
                  <div className="price-slider-wrapper">
                    <div className="price-slider-track">
                      <div 
                        className="price-slider-progress"
                        style={{
                          left: `${(priceRange[0] / 50000) * 100}%`,
                          width: `${((priceRange[1] - priceRange[0]) / 50000) * 100}%`
                        }}
                      ></div>
                      <input
                        type="range"
                        className="price-slider price-slider-min"
                        min="0"
                        max="50000"
                        step="1000"
                        value={priceRange[0]}
                        onChange={(e) => {
                          const newMin = Math.min(+e.target.value, priceRange[1])
                          setPriceRange([newMin, priceRange[1]])
                        }}
                      />
                      <input
                        type="range"
                        className="price-slider price-slider-max"
                        min="0"
                        max="50000"
                        step="1000"
                        value={priceRange[1]}
                        onChange={(e) => {
                          const newMax = Math.max(+e.target.value, priceRange[0])
                          setPriceRange([priceRange[0], newMax])
                        }}
                      />
                    </div>
                    <div className="price-limits">
                      <span>0 ₽</span>
                      <span>50 000 ₽</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="filter-group">
                <h3>Сортировка</h3>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value as 'price' | 'rating' | 'name' | 'newest')}
                  className="sort-select"
                >
                  <option value="newest">Сначала новинки</option>
                  <option value="price">По цене (возрастание)</option>
                  <option value="rating">По рейтингу</option>
                  <option value="name">По названию</option>
                </select>
              </div>

              <div className="filter-group">
                <h3>Быстрые фильтры</h3>
                <div className="quick-filters">
                  <button 
                    className={`filter-tag ${quickFilters.bestsellers ? 'active' : ''}`}
                    onClick={() => toggleQuickFilter('bestsellers')}
                  >
                    🔥 Хиты продаж
                  </button>
                  <button 
                    className={`filter-tag ${quickFilters.newProducts ? 'active' : ''}`}
                    onClick={() => toggleQuickFilter('newProducts')}
                  >
                    🆕 Новинки
                  </button>
                  <button 
                    className={`filter-tag ${quickFilters.freeShipping ? 'active' : ''}`}
                    onClick={() => toggleQuickFilter('freeShipping')}
                  >
                    🚚 Бесплатная доставка
                  </button>
                  <button 
                    className={`filter-tag ${quickFilters.inStock ? 'active' : ''}`}
                    onClick={() => toggleQuickFilter('inStock')}
                  >
                    💯 В наличии
                  </button>
                  <button 
                    className={`filter-tag ${quickFilters.withDiscount ? 'active' : ''}`}
                    onClick={() => toggleQuickFilter('withDiscount')}
                  >
                    💰 Со скидкой
                  </button>
                </div>
              </div>

              {viewedProducts.length > 0 && (
                <div className="viewed-products">
                  <h3>Вы смотрели</h3>
                  {viewedProducts.slice(0, 3).map(productId => {
                    const product = products.find(p => p.id === productId)
                    if (!product) return null
                    return (
                      <div 
                        key={productId} 
                        className="viewed-item"
                        onClick={() => openProductModal(product)}
                      >
                        <img src={product.images[0]} alt={product.name} />
                        <div>
                          <p>{product.name}</p>
                          <strong>{product.price.toLocaleString()} ₽</strong>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </aside>

            {/* Products Grid */}
            <section className="products-section">
              <div className="section-header">
                <div>
                  <h2>Каталог материалов</h2>
                  <p>Найдено {filteredProducts.length} товаров</p>
                </div>
                <div className="view-controls">
                  <button className="view-btn active">🟰</button>
                  <button className="view-btn">⬜</button>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">🔍</div>
                  <h3>Товары не найдены</h3>
                  <p>Попробуйте изменить параметры фильтрации</p>
                  <button 
                    className="btn btn--primary"
                    onClick={() => {
                      setSelectedCategory('all')
                      setPriceRange([0, 50000])
                      setSearchQuery('')
                      setQuickFilters({
                        bestsellers: false,
                        newProducts: false,
                        freeShipping: false,
                        inStock: false,
                        withDiscount: false
                      })
                    }}
                  >
                    Сбросить фильтры
                  </button>
                </div>
              ) : (
                <>
                  <div className="products-grid">
                    {filteredProducts.slice(0, visibleProductsCount).map(product => (
                      <div key={product.id} className="product-card">
                      <div className="product-card__badges">
                        {product.isNew && <span className="badge badge-new">Новинка</span>}
                        {product.isBestseller && <span className="badge badge-bestseller">Хит</span>}
                        {product.originalPrice && (
                          <span className="badge badge-discount">
                            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                          </span>
                        )}
                        {product.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="badge">{tag}</span>
                        ))}
                      </div>

                      <div 
                        className="product-card__image"
                        onClick={() => openProductModal(product)}
                      >
                        <img src={product.images[0]} alt={product.name} />
                        <div className="product-card__overlay">
                          <button className="quick-view-btn">Быстрый просмотр</button>
                        </div>
                      </div>

                      <div className="product-card__content">
                        <div className="product-card__category">{product.category.name}</div>
                        <h3 onClick={() => openProductModal(product)}>{product.name}</h3>
                        <p className="product-card__description">{product.shortDescription}</p>
                        
                        <div className="product-card__rating">
                          <div className="stars">
                            {'★'.repeat(Math.floor(product.rating))}
                            {'☆'.repeat(5 - Math.floor(product.rating))}
                          </div>
                          <span>({product.reviewCount})</span>
                        </div>

                        <div className="product-card__vendor">
                          {product.vendor.name} ★ {product.vendor.rating}
                        </div>

                        <div className="product-card__shipping">
                          {product.shipping.free ? (
                            <span className="free-shipping">🚚 Бесплатная доставка</span>
                          ) : (
                            <span className="paid-shipping">📦 Доставка от 500 ₽</span>
                          )}
                          <span className="delivery-time">{product.vendor.deliveryTime}</span>
                        </div>

                        <div className="product-card__stock">
                          {product.stock > 10 ? (
                            <span className="in-stock">✓ В наличии ({product.stock} {product.stockUnit})</span>
                          ) : product.stock > 0 ? (
                            <span className="low-stock">⚠️ Мало осталось</span>
                          ) : (
                            <span className="out-of-stock">✗ Нет в наличии</span>
                          )}
                        </div>

                        <div className="product-card__footer">
                          <div className="product-card__price">
                            <div className="price-main">
                              <strong>{product.price.toLocaleString()} ₽</strong>
                              {product.originalPrice && (
                                <span className="original-price">{product.originalPrice.toLocaleString()} ₽</span>
                              )}
                            </div>
                            <span className="product-card__unit">/{product.unit}</span>
                          </div>

                          <button 
                            className="add-to-cart-btn"
                            onClick={(e) => {
                              e.stopPropagation()
                              addToCart(product.id)
                            }}
                            disabled={product.stock === 0}
                          >
                            {product.stock === 0 ? 'Нет в наличии' : 'В корзину'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  </div>
                  {visibleProductsCount < filteredProducts.length && (
                    <div className="load-more-container">
                      <button 
                        className="btn btn--primary load-more-btn"
                        onClick={() => setVisibleProductsCount(prev => Math.min(prev + 6, filteredProducts.length))}
                      >
                        Показать еще ({filteredProducts.length - visibleProductsCount} товаров)
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* Special Offer Banner */}
      <section className="special-offer">
        <div className="container">
          <div className="special-offer__content">
            <div className="special-offer__text">
              <h2>Специальное предложение для оптовиков</h2>
              <p>Персональные скидки до 25% при заказе от 500 000 ₽</p>
              <button className="btn btn--white">Получить расчет</button>
            </div>
            <div className="special-offer__image">
              <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&h=400&q=80" alt="Специальное предложение" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer__content">
            <div className="footer__section">
              <div className="footer__logo">
                <h3>СтройСайт</h3>
                <p>Оптово-розничные поставки строительных материалов по всей России</p>
              </div>
              <div className="footer__social">
                <a href="#" className="social-link">VK</a>
                <a href="#" className="social-link">TG</a>
                <a href="#" className="social-link">YT</a>
              </div>
            </div>

            <div className="footer__section">
              <h4>Каталог</h4>
              <ul className="footer__links">
                {categories.slice(0, 4).map(category => (
                  <li key={category.id}><a href="#">{category.name}</a></li>
                ))}
                <li><a href="#">Все категории</a></li>
              </ul>
            </div>

            <div className="footer__section">
              <h4>Компания</h4>
              <ul className="footer__links">
                <li><a href="#">О нас</a></li>
                <li><a href="#">Контакты</a></li>
                <li><a href="#">Доставка и оплата</a></li>
                <li><a href="#">Гарантия</a></li>
                <li><a href="#">Отзывы</a></li>
              </ul>
            </div>

            <div className="footer__section">
              <h4>Контакты</h4>
              <div className="footer__contacts">
                <div className="contact-item">
                  <span>📞</span>
                  <div>
                    <strong>8 (800) 123-45-67</strong>
                    <p>Бесплатный звонок по России</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span>✉️</span>
                  <div>
                    <strong>info@stroymarket.ru</strong>
                    <p>Электронная почта</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span>🕒</span>
                  <div>
                    <strong>Пн-Пт: 9:00-18:00</strong>
                    <p>Время работы</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <div className="footer__copyright">
              <p>© 2024 СтройСайт. Все права защищены.</p>
            </div>
            <div className="footer__payments">
              <span>Принимаем к оплате:</span>
              <div className="payment-methods">
                <span>💳</span>
                <span>📱</span>
                <span>🏦</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <aside className={`cart-sidebar ${isCartOpen ? 'active' : ''}`}>
        <div className="cart-sidebar__header">
          <h3>🛒 Корзина</h3>
          <button className="close-cart" onClick={() => setIsCartOpen(false)}>×</button>
        </div>

        <div className="cart-sidebar__content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart__icon">🛒</div>
              <h4>Корзина пуста</h4>
              <p>Добавьте товары из каталога</p>
              <button className="btn btn--primary" onClick={() => setIsCartOpen(false)}>
                Продолжить покупки
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map(item => (
                  <div key={item.productId} className="cart-item">
                    <img src={item.product.images[0]} alt={item.product.name} />
                    <div className="cart-item__info">
                      <h4>{item.product.name}</h4>
                      <div className="cart-item__price">
                        {item.product.price.toLocaleString()} ₽
                      </div>
                      <div className="cart-item__actions">
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="quantity-btn"
                        >
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="quantity-btn"
                        >
                          +
                        </button>
                        <button 
                          className="remove-btn"
                          onClick={() => removeFromCart(item.productId)}
                          title="Удалить"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-total">
                <div className="cart-total__row">
                  <span>Товары ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</span>
                  <span>{cartTotal.toLocaleString()} ₽</span>
                </div>
                <div className="cart-total__row">
                  <span>Доставка</span>
                  <span className="free">Бесплатно</span>
                </div>
                <div className="cart-total__row total">
                  <span>Итого</span>
                  <span>{cartTotal.toLocaleString()} ₽</span>
                </div>

                <div className="cart-actions">
                  <button className="btn btn--primary checkout-btn">
                    Оформить заказ
                  </button>
                  <button className="btn btn--ghost clear-cart-btn" onClick={clearCart}>
                    Очистить корзину
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </aside>

      {/* Cart Sidebar Overlay */}
      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>
      )}

      {/* Product Modal */}
      {activeProduct && (
        <div className="modal-overlay" onClick={() => setActiveProduct(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveProduct(null)}>×</button>
            
            <div className="modal__gallery">
              <div className="modal__main-image">
                <img src={activeProduct.images[activeImageIndex]} alt={activeProduct.name} />
              </div>
              <div className="modal__thumbnails">
                {activeProduct.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt=""
                    className={index === activeImageIndex ? 'active' : ''}
                    onClick={() => setActiveImageIndex(index)}
                  />
                ))}
              </div>
            </div>

            <div className="modal__content">
              <div className="modal__header">
                <span className="category-badge">{activeProduct.category.name}</span>
                <h2>{activeProduct.name}</h2>
                <div className="modal__rating">
                  <div className="stars">
                    {'★'.repeat(Math.floor(activeProduct.rating))}
                    {'☆'.repeat(5 - Math.floor(activeProduct.rating))}
                  </div>
                  <span>({activeProduct.reviewCount} отзывов)</span>
                </div>
              </div>

              <div className="modal__description">
                <p>{activeProduct.description}</p>
              </div>

              <div className="modal__features">
                <h4>Особенности:</h4>
                <ul>
                  {activeProduct.features.map((feature, index) => (
                    <li key={index}>✓ {feature}</li>
                  ))}
                </ul>
              </div>

              <div className="modal__specs">
                <h4>Характеристики:</h4>
                <div className="specs-grid">
                  {Object.entries(activeProduct.specifications).map(([key, value]) => (
                    <div key={key} className="spec-item">
                      <span>{key}:</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal__vendor">
                <h4>Поставщик:</h4>
                <div className="vendor-info">
                  <strong>{activeProduct.vendor.name}</strong>
                  <span>Рейтинг: ★ {activeProduct.vendor.rating}</span>
                  <span>Доставка: {activeProduct.vendor.deliveryTime}</span>
                </div>
              </div>

              <div className="modal__shipping">
                <h4>Доставка:</h4>
                <p>
                  {activeProduct.shipping.free ? '🚚 Бесплатная доставка' : '📦 Платная доставка'} • 
                  Срок: {activeProduct.shipping.minDays}-{activeProduct.shipping.maxDays} дней
                </p>
              </div>

              <div className="modal__stock">
                <h4>Наличие:</h4>
                <p className={activeProduct.stock > 0 ? 'in-stock' : 'out-of-stock'}>
                  {activeProduct.stock > 0 
                    ? `✓ В наличии: ${activeProduct.stock} ${activeProduct.stockUnit}`
                    : '✗ Нет в наличии'
                  }
                </p>
              </div>

              <div className="modal__footer">
                <div className="modal__price">
                  <div className="price-main">
                    <strong>{activeProduct.price.toLocaleString()} ₽</strong>
                    {activeProduct.originalPrice && (
                      <span className="price-original">
                        {activeProduct.originalPrice.toLocaleString()} ₽
                      </span>
                    )}
                  </div>
                  <span className="price-unit">/{activeProduct.unit}</span>
                </div>

                <div className="modal__actions">
                  <button 
                    className={`btn ${cartItems.some(item => item.productId === activeProduct.id) ? 'btn--outline' : 'btn--primary'}`}
                    onClick={() => addToCart(activeProduct.id)}
                    disabled={activeProduct.stock === 0}
                  >
                    {cartItems.some(item => item.productId === activeProduct.id) 
                      ? '✓ В корзине' 
                      : activeProduct.stock === 0 
                        ? 'Нет в наличии'
                        : 'Добавить в корзину'
                    }
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scroll to Top */}
      <button 
        className="scroll-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    </div>
  )
}

export default App