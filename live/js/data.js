const BRAND = {
  name: "SaitoChocolatier",
  short: "Saito",
  tagline: "Brownies de autor e bonbons finos",
  whatsapp: "5511999999999",
  coupon: "SAITO10",
  logo: "images/saito-logo.png",
  logoSeal: "images/saito-logo-seal.jpeg",
};

const SITE_VIDEOS = {
  hero: "videos/hero-saito.mp4",
  pin: "videos/IMG_2526.MOV",
  footer: "videos/IMG_3140.MOV",
};

const FLAVOR_VIDEOS = {
  "brownie-original": "videos/IMG_3153.MOV",
  "brownie-framboesa": "videos/IMG_3159.MOV",
  "brownie-noir": "videos/IMG_3156.MOV",
  "bonbon-rubi": "videos/IMG_3165.MOV",
  "bonbon-azul": "videos/IMG_3018.MOV",
  "bonbon-assort": "videos/IMG_3006.MOV",
};

const FLAVORS = [
  {
    id: "brownie-original",
    type: "brownie",
    name: "Brownie Saito Original",
    color: "brown",
    rotation: "rotate-left",
    tag: "Brownie · Assinatura",
    desc: "Chocolate 70%, casquinha caramelizada e miolo úmido — a base da nossa chocolatier.",
    price: 19.9,
    rating: 4.9,
    reviews: 2180,
    ingredients: ["Cacau 70%", "Manteiga francesa", "Nozes"],
  },
  {
    id: "brownie-framboesa",
    type: "brownie",
    name: "Brownie Framboesa",
    color: "red",
    rotation: "rotate-right",
    tag: "Brownie · Estação",
    desc: "Ganache de framboesa sobre brownie intenso. Doce, ácido e profundo.",
    price: 22.9,
    rating: 4.8,
    reviews: 940,
    ingredients: ["Framboesa", "Chocolate amargo", "Creme"],
  },
  {
    id: "brownie-noir",
    type: "brownie",
    name: "Brownie Noir 85%",
    color: "black",
    rotation: "rotate-left",
    tag: "Brownie · Intenso",
    desc: "Cacau 85% e ganache dupla com flor de sal. Para quem ama chocolate forte.",
    price: 25.9,
    rating: 5.0,
    reviews: 1050,
    ingredients: ["Cacau 85%", "Ganache", "Flor de sal"],
  },
  {
    id: "bonbon-rubi",
    type: "bonbon",
    name: "Bonbon Rubi",
    color: "red",
    rotation: "rotate-right",
    tag: "Bonbon · Rubi",
    desc: "Bombom rubi com textura vibrante e recheio cremoso — joia da vitrine Saito.",
    price: 8.9,
    rating: 4.9,
    reviews: 760,
    ingredients: ["Chocolate rubi", "Ganache", "Cacau"],
  },
  {
    id: "bonbon-azul",
    type: "bonbon",
    name: "Bonbon Céu Azul",
    color: "blue",
    rotation: "rotate-left",
    tag: "Bonbon · Céu",
    desc: "Bonbon em formato pirâmide, tom azul delicado e chocolate branco de alta pureza.",
    price: 9.9,
    rating: 4.8,
    reviews: 540,
    ingredients: ["Chocolate branco", "Baunilha", "Manteiga"],
  },
  {
    id: "bonbon-assort",
    type: "bonbon",
    name: "Bonbon Assorti",
    color: "orange",
    rotation: "rotate-right",
    tag: "Bonbon · Caixa",
    desc: "Seleção de bonbons da casa em apresentação premium — ideal para presentear.",
    price: 49.9,
    rating: 5.0,
    reviews: 420,
    ingredients: ["Mix da casa", "Ganaches", "Decoração artesanal"],
  },
];

const NUTRIENTS = [
  { label: "Brownies", amount: "3+" },
  { label: "Bonbons", amount: "3+" },
  { label: "Cacau fino", amount: "70%" },
  { label: "Entrega", amount: "38 min" },
];

const TESTIMONIALS = [
  { src: "videos/IMG_3153.MOV", name: "Marina K.", quote: "Os bonbons são joias. Os brownies, perfeitos.", city: "São Paulo" },
  { src: "videos/IMG_3159.MOV", name: "Rafael S.", quote: "Chegou quentinho. Experiência de chocolatier.", city: "Campinas" },
  { src: "videos/IMG_3165.MOV", name: "Julia M.", quote: "O coffret surpreendeu toda a família.", city: "Santos" },
  { src: "videos/IMG_3173.MOV", name: "Pedro L.", quote: "Brownie Noir e bonbon rubi — combo ideal.", city: "Ribeirão" },
  { src: "videos/IMG_3179.MOV", name: "Ana C.", quote: "Vitrine linda, sabor à altura.", city: "Guarulhos" },
  { src: "videos/IMG_3018.MOV", name: "Lucas F.", quote: "Bonbon Céu Azul é único.", city: "Osasco" },
  { src: "videos/IMG_3006.MOV", name: "Beatriz A.", quote: "Já encomendei brownies e bonbons juntos.", city: "Sorocaba" },
];

const COMBOS = [
  {
    id: "duo",
    name: "Coffret Duo",
    desc: "1 brownie + 1 bonbon à escolha + caixa presente Saito",
    price: 44.9,
    oldPrice: 54.7,
    badge: "Presente",
    items: ["1 brownie", "1 bonbon", "Cartão Saito"],
  },
  {
    id: "familia",
    name: "Coffret Maison",
    desc: "Mix de 6 brownies e bonbons da casa + frete grátis",
    price: 119.9,
    oldPrice: 149.4,
    badge: "Favorito",
    featured: true,
    items: ["6 peças mix", "Frete grátis", "Brinde"],
  },
  {
    id: "festa",
    name: "Coffret Gala",
    desc: "12 peças (brownies + bonbons) para eventos e celebrações",
    price: 219.9,
    oldPrice: 289.8,
    badge: "Eventos",
    items: ["12 unidades", "Topper", "Entrega agendada"],
  },
];

const PROCESS = [
  { step: "01", title: "Seleção", text: "Cacau e chocolate com origem definida para brownies e bonbons." },
  { step: "02", title: "Atelier", text: "Produção em pequenos lotes — massa de brownie e bonbons no mesmo padrão Saito." },
  { step: "03", title: "Acabamento", text: "Assamento, temperagem e decoração manual de cada peça." },
  { step: "04", title: "Entrega", text: "Embalagem térmica para brownies; caixa premium para bonbons." },
];

const FAQ = [
  {
    q: "A SaitoChocolatier vende o quê?",
    a: "Brownies artesanais e bonbons finos, todos produzidos no nosso atelier com chocolate de alta qualidade.",
  },
  {
    q: "Qual o prazo de entrega?",
    a: "30 a 45 minutos nas regiões atendidas. Encomendas para eventos podem ser agendadas.",
  },
  {
    q: "Os brownies chegam quentes?",
    a: "Sim, em embalagem térmica. Bonbons vão em caixa rigida para manter formato e frescor.",
  },
  {
    q: "Posso montar um coffret personalizado?",
    a: "Sim. Escolha brownies e bonbons no carrinho ou peça pelo WhatsApp.",
  },
  {
    q: "Há opção sem glúten?",
    a: "Brownies sem glúten sob encomenda. Informe no pedido.",
  },
];

const STATS = [
  { value: 85000, suffix: "+", label: "Peças entregues" },
  { value: 4.9, suffix: "", label: "Avaliação média", decimals: 1 },
  { value: 38, suffix: " min", label: "Entrega média" },
  { value: 6, suffix: "", label: "Criações no cardápio" },
];

const MARQUEE = [
  "SAITO CHOCOLATIER",
  "BROWNIES DE AUTOR",
  "BONBONS FINOS",
  "CHOCOLATE DE ORIGEM",
  "FEITO NO ATELIER",
  "ENTREGA EXPRESS",
];
