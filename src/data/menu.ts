export type Lang = "pl" | "en" | "ru";
export type Category =
  | "popular"
  | "starters"
  | "soups"
  | "khinkali"
  | "round"
  | "adjarian"
  | "desserts"
  | "drinks"
  | "mangal";
type Local = { pl: string; en: string; ru: string };
export type Dish = {
  id: string;
  category: Category;
  name: Local;
  price?: number;
  image?: string;
  featured?: boolean;
};
const l = (pl: string, en: string, ru: string): Local => ({ pl, en, ru });
export const categories: { id: Category; label: Local }[] = [
  { id: "popular", label: l("Popularne", "Popular", "Популярное") },
  { id: "starters", label: l("Przystawki", "Starters", "Закуски") },
  { id: "soups", label: l("Zupy", "Soups", "Супы") },
  { id: "khinkali", label: l("Chinkali", "Khinkali", "Хинкали") },
  {
    id: "round",
    label: l("Chaczapuri okrągłe", "Round khachapuri", "Круглые хачапури"),
  },
  {
    id: "adjarian",
    label: l(
      "Chaczapuri adżarskie",
      "Adjarian khachapuri",
      "Аджарские хачапури",
    ),
  },
  { id: "desserts", label: l("Desery", "Desserts", "Десерты") },
  { id: "drinks", label: l("Napoje", "Drinks", "Напитки") },
  {
    id: "mangal",
    label: l("Mangal i wina", "Mangal & wines", "Мангал и вина"),
  },
];
const items: Dish[] = [
  {
    id: "salad",
    category: "starters",
    name: l(
      "Sałatka gruzińska z orzechami",
      "Georgian salad with walnuts",
      "Грузинский салат с орехами",
    ),
    price: 37,
    image: "/media/vazi/salad.webp",
  },
  {
    id: "ajapsandali-cold",
    category: "starters",
    name: l(
      "Adżapsandali na zimno",
      "Cold ajapsandali",
      "Холодный аджапсандали",
    ),
    price: 27,
  },
  {
    id: "kharcho",
    category: "soups",
    name: l("Charczo", "Kharcho", "Харчо"),
    price: 27,
    image: "/media/vazi/kharcho.webp",
    featured: true,
  },
  {
    id: "kh-meat",
    category: "khinkali",
    name: l(
      "Chinkali z mięsem, 3 szt.",
      "Khinkali with meat, 3 pcs",
      "Хинкали с мясом, 3 шт.",
    ),
    price: 35,
    image: "/media/vazi/khinkali.webp",
    featured: true,
  },
  {
    id: "kh-cheese",
    category: "khinkali",
    name: l(
      "Chinkali z serem, 3 szt.",
      "Khinkali with cheese, 3 pcs",
      "Хинкали с сыром, 3 шт.",
    ),
    price: 34,
    featured: true,
  },
  {
    id: "kh-spinach",
    category: "khinkali",
    name: l(
      "Chinkali z serem i szpinakiem, 3 szt.",
      "Khinkali with cheese and spinach, 3 pcs",
      "Хинкали с сыром и шпинатом, 3 шт.",
    ),
    price: 34,
  },
  {
    id: "imereti",
    category: "round",
    name: l(
      "Chaczapuri imeretyńskie",
      "Imeretian khachapuri",
      "Хачапури по-имеретински",
    ),
    price: 39,
    image: "/media/vazi/imeretian.webp",
    featured: true,
  },
  {
    id: "four-cheese",
    category: "round",
    name: l("Cztery sery", "Four cheeses", "Четыре сыра"),
    price: 45,
  },
  {
    id: "round-spinach",
    category: "round",
    name: l("Ze szpinakiem", "With spinach", "Со шпинатом"),
    price: 39,
  },
  {
    id: "pork",
    category: "round",
    name: l("Mix z wieprzowiną", "Pork mix", "Микс со свининой"),
    price: 45,
  },
  {
    id: "chicken",
    category: "round",
    name: l("Mix z kurczakiem", "Chicken mix", "Микс с курицей"),
    price: 45,
  },
  {
    id: "classic",
    category: "adjarian",
    name: l(
      "Adżarskie klasyczne",
      "Classic Adjarian",
      "Аджарское классическое",
    ),
    price: 41,
    image: "/media/vazi/hero-khachapuri.webp",
    featured: true,
  },
  {
    id: "three-cheese",
    category: "adjarian",
    name: l("Trzy sery", "Three cheeses", "Три сыра"),
    price: 47,
  },
  {
    id: "gorgonzola",
    category: "adjarian",
    name: l(
      "Adżarskie z gorgonzolą",
      "Adjarian with gorgonzola",
      "Аджарское с горгонзолой",
    ),
    price: 49,
    featured: true,
  },
  {
    id: "adj-spinach",
    category: "adjarian",
    name: l("Ze szpinakiem", "With spinach", "Со шпинатом"),
    price: 41,
  },
  {
    id: "adj-ajapsandali",
    category: "adjarian",
    name: l("Adżapsandali", "Ajapsandali", "Аджапсандали"),
    price: 45,
  },
  {
    id: "adj-meat",
    category: "adjarian",
    name: l("Z mięsem", "With meat", "С мясом"),
    price: 47,
  },
  {
    id: "bacon",
    category: "adjarian",
    name: l("Z boczkiem", "With bacon", "С беконом"),
    price: 45,
  },
  {
    id: "try",
    category: "adjarian",
    name: l("Warto Spróbować", "Worth Trying", "Стоит попробовать"),
    price: 56,
    featured: true,
  },
  {
    id: "medok",
    category: "desserts",
    name: l("Medok", "Medok honey cake", "Медовик"),
    price: 21,
    image: "/media/vazi/medok.webp",
    featured: true,
  },
  {
    id: "water",
    category: "drinks",
    name: l(
      "Woda niegazowana 0.5 l",
      "Still water 0.5 l",
      "Вода без газа 0,5 л",
    ),
    price: 11,
  },
  {
    id: "apple",
    category: "drinks",
    name: l("Sok jabłkowy 0.33 l", "Apple juice 0.33 l", "Яблочный сок 0,33 л"),
    price: 13,
  },
  {
    id: "lemonade",
    category: "drinks",
    name: l(
      "Gruzińska lemoniada 0.5 l",
      "Georgian lemonade 0.5 l",
      "Грузинский лимонад 0,5 л",
    ),
    price: 19,
  },
  {
    id: "mangal",
    category: "mangal",
    name: l(
      "Mangal, szaszłyk i gruzińskie wina",
      "Mangal, shashlik and Georgian wines",
      "Мангал, шашлык и грузинские вина",
    ),
    image: "/media/vazi/mangal.webp",
  },
];
export const menu = [
  ...items,
  ...items
    .filter((i) => i.featured)
    .map((i) => ({
      ...i,
      id: `popular-${i.id}`,
      category: "popular" as Category,
    })),
];
