export type MenuTopicId =
  | 'todos'
  | 'bolinhos'
  | 'petiscos'
  | 'porcao-pastel'
  | 'pastel-grande'
  | 'bebidas';

export interface MenuProduct {
  id: string;
  name: string;
  price: number;
  description?: string;
  subtopic?: string;
}

export interface MenuTopic {
  id: Exclude<MenuTopicId, 'todos'>;
  title: string;
  subtitle: string;
  highlightNote?: string;
  allowsTwoFlavors?: boolean;
  twoFlavorLabel?: string;
  image?: string;
  imageAlt?: string;
  items: MenuProduct[];
}

export interface AddonGroup {
  title: string;
  items: MenuProduct[];
}

export const MENU_TOPIC_TABS: { id: MenuTopicId; label: string }[] = [
  { id: 'todos', label: 'Tudo' },
  { id: 'bolinhos', label: 'Bolinhos' },
  { id: 'petiscos', label: 'Petiscos' },
  { id: 'porcao-pastel', label: 'Porção Pastel' },
  { id: 'pastel-grande', label: 'Pastel Grande' },
  { id: 'bebidas', label: 'Bebidas' },
];

export const MENU_TOPICS: MenuTopic[] = [
  {
    id: 'bolinhos',
    title: 'Bolinhos',
    subtitle: '6 unidades · Crocantes por fora e cremosos por dentro',
    highlightNote: 'Escolha até 2 sabores por porção',
    allowsTwoFlavors: true,
    twoFlavorLabel: 'Bolinhos (6 unid.) — Meio a meio',
    image: '/assets/aistudio/855F692D-A86A-44D9-9067-69C5E8AF9F51_698c407b.png',
    imageAlt:
      'Cesta de vime com seis bolinhos dourados e crocantes da Manobelle Point dos Bolinhos',
    items: [
      { id: 'bol-camarao', name: 'Camarão', price: 35 },
      { id: 'bol-siri', name: 'Siri', price: 35 },
      { id: 'bol-aratu', name: 'Aratu', price: 35 },
      { id: 'bol-bacalhau', name: 'Bacalhau', price: 35 },
      { id: 'bol-carne-sol', name: 'Carne do Sol', price: 30 },
      { id: 'bol-nordestino', name: 'Nordestino', price: 32 },
      { id: 'bol-queijo-oregano', name: 'Queijo com Orégano', price: 20 },
      { id: 'bol-queijo-presunto', name: 'Queijo e Presunto', price: 20 },
    ],
  },
  {
    id: 'petiscos',
    title: 'Petiscos',
    subtitle: '6 unidades · Clássicos sequinhos para compartilhar',
    image: '/assets/aistudio/2BBECA1A-3019-47C6-9D0B-BEB5E38FF2EC_47ee8db7.png',
    imageAlt:
      'Duas cestas de vime com seis quibes dourados e seis coxinhas crocantes sobre mesa de madeira',
    items: [
      { id: 'pet-quibe', name: 'Quibe', price: 20 },
      { id: 'pet-quibe-queijo', name: 'Quibe com Queijo', price: 25 },
      { id: 'pet-coxinha', name: 'Coxinha', price: 20 },
    ],
  },
  {
    id: 'porcao-pastel',
    title: 'Porção de Pastel',
    subtitle: '10 unidades · Massa leve, sequinha e bem recheada',
    highlightNote: 'Escolha até 2 sabores por porção',
    allowsTwoFlavors: true,
    twoFlavorLabel: 'Porção de Pastel (10 unid.) — Meio a meio',
    image: '/assets/aistudio/1AC371AD-AFCB-4B59-918B-22E393FB84C1_469658a0.png',
    imageAlt:
      'Cesta de vime com dez pastéis dourados e crocantes da Manobelle sobre mesa de madeira',
    items: [
      { id: 'pp-camarao', name: 'Camarão', price: 32 },
      { id: 'pp-camarao-queijo', name: 'Camarão com Queijo', price: 35 },
      { id: 'pp-siri', name: 'Siri', price: 32 },
      { id: 'pp-siri-queijo', name: 'Siri com Queijo', price: 35 },
      { id: 'pp-aratu', name: 'Aratu', price: 32 },
      { id: 'pp-aratu-queijo', name: 'Aratu com Queijo', price: 35 },
      { id: 'pp-polvo', name: 'Polvo', price: 32 },
      { id: 'pp-polvo-queijo', name: 'Polvo com Queijo', price: 35 },
      { id: 'pp-frango', name: 'Frango', price: 22 },
      { id: 'pp-frango-queijo', name: 'Frango com Queijo', price: 25 },
      { id: 'pp-carne', name: 'Carne', price: 22 },
      { id: 'pp-carne-queijo', name: 'Carne com Queijo', price: 25 },
      { id: 'pp-carne-sol', name: 'Carne do Sol', price: 25 },
      { id: 'pp-carne-sol-queijo', name: 'Carne do Sol com Queijo', price: 28 },
      { id: 'pp-queijo-presunto', name: 'Queijo e Presunto', price: 20 },
      { id: 'pp-calabresa-queijo', name: 'Calabresa com Queijo', price: 22 },
    ],
  },
  {
    id: 'pastel-grande',
    title: 'Pastel Grande',
    subtitle: 'Frito na hora · Tradicionais, Doces, Frutos do Mar e Especiais',
    image: '/assets/aistudio/F90C57AB-DC69-4E01-AE53-E10C307D74FC_e9acce9f.png',
    imageAlt:
      'Pastel grande artesanal quentinho e crocante partido ao meio com queijo derretido',
    items: [
      // Tradicionais
      { id: 'pg-frango', name: 'Frango', price: 18, subtopic: 'Tradicionais' },
      { id: 'pg-frango-queijo', name: 'Frango com Queijo', price: 20, subtopic: 'Tradicionais' },
      {
        id: 'pg-frango-supreme',
        name: 'Frango Supreme',
        price: 24,
        description: 'Frango, mussarela, requeijão cremoso e milho.',
        subtopic: 'Tradicionais',
      },
      { id: 'pg-carne', name: 'Carne', price: 20, subtopic: 'Tradicionais' },
      { id: 'pg-carne-queijo', name: 'Carne com Queijo', price: 22, subtopic: 'Tradicionais' },
      {
        id: 'pg-carne-supreme',
        name: 'Carne Supreme',
        price: 26,
        description: 'Carne, milho, azeitona, mussarela e requeijão cremoso.',
        subtopic: 'Tradicionais',
      },
      { id: 'pg-queijo-presunto', name: 'Queijo e Presunto', price: 18, subtopic: 'Tradicionais' },
      { id: 'pg-queijo-oregano', name: 'Queijo com Orégano', price: 16, subtopic: 'Tradicionais' },
      { id: 'pg-queijo-milho', name: 'Queijo com Milho', price: 17, subtopic: 'Tradicionais' },
      { id: 'pg-queijo-acebolado', name: 'Queijo Acebolado', price: 16, subtopic: 'Tradicionais' },
      { id: 'pg-calabresa-queijo', name: 'Calabresa com Queijo', price: 18, subtopic: 'Tradicionais' },
      {
        id: 'pg-marguerita',
        name: 'Marguerita',
        price: 18,
        description: 'Mussarela, tomate, manjericão e orégano.',
        subtopic: 'Tradicionais',
      },

      // Doces
      { id: 'pg-doce-leite-queijo', name: 'Doce de Leite com Queijo', price: 18, subtopic: 'Doces' },
      { id: 'pg-brigadeiro-queijo', name: 'Brigadeiro com Queijo', price: 18, subtopic: 'Doces' },
      { id: 'pg-romeu-julieta', name: 'Romeu e Julieta', price: 18, subtopic: 'Doces' },

      // Frutos do Mar
      { id: 'pg-camarao', name: 'Camarão', price: 35, subtopic: 'Frutos do Mar' },
      { id: 'pg-camarao-queijo', name: 'Camarão com Queijo', price: 38, subtopic: 'Frutos do Mar' },
      {
        id: 'pg-camarao-cream-cheese',
        name: 'Camarão com Cream Cheese',
        price: 40,
        subtopic: 'Frutos do Mar',
      },
      { id: 'pg-siri', name: 'Siri', price: 35, subtopic: 'Frutos do Mar' },
      { id: 'pg-siri-queijo', name: 'Siri com Queijo', price: 38, subtopic: 'Frutos do Mar' },
      {
        id: 'pg-siri-cream-cheese',
        name: 'Siri com Cream Cheese',
        price: 40,
        subtopic: 'Frutos do Mar',
      },
      { id: 'pg-aratu', name: 'Aratu', price: 35, subtopic: 'Frutos do Mar' },
      { id: 'pg-aratu-queijo', name: 'Aratu com Queijo', price: 38, subtopic: 'Frutos do Mar' },
      { id: 'pg-polvo', name: 'Polvo', price: 35, subtopic: 'Frutos do Mar' },
      { id: 'pg-polvo-queijo', name: 'Polvo com Queijo', price: 38, subtopic: 'Frutos do Mar' },

      // Especiais
      {
        id: 'pg-manobelle-especial',
        name: 'Manobelle Especial da Casa',
        price: 45,
        description: 'Camarão, siri, bacalhau, mussarela, passas e azeitona.',
        subtopic: 'Especiais',
      },
      {
        id: 'pg-x-frutos-mar',
        name: 'X-Frutos do Mar',
        price: 50,
        description: 'Camarão, siri, aratú, polvo, bacalhau e mussarela.',
        subtopic: 'Especiais',
      },
      {
        id: 'pg-x-marisco',
        name: 'X-Marisco',
        price: 45,
        description: 'Camarão, siri, aratu, polvo e mussarela.',
        subtopic: 'Especiais',
      },
      {
        id: 'pg-nordestino',
        name: 'Nordestino',
        price: 28,
        description: 'Carne do sol, banana-da-terra e mussarela.',
        subtopic: 'Especiais',
      },
    ],
  },
  {
    id: 'bebidas',
    title: 'Bebidas',
    subtitle: 'Geladas para acompanhar seu pedido na orla',
    items: [
      { id: 'beb-agua', name: 'Água', price: 3 },
      { id: 'beb-agua-gas', name: 'Água com Gás', price: 6 },
      { id: 'beb-tonica', name: 'Água Tônica', price: 6 },
      { id: 'beb-suco', name: 'Suco Garrafa', price: 6 },
      { id: 'beb-h2o', name: 'H2O', price: 7 },
      { id: 'beb-h2o-15', name: 'H2O 1,5L', price: 18 },
      { id: 'beb-refri-1l', name: 'Refri 1L', price: 10 },
      { id: 'beb-coca-1l', name: 'Coca 1L', price: 12 },
      { id: 'beb-coca-1l-zero', name: 'Coca 1L Zero', price: 12 },
      { id: 'beb-cola-lata', name: 'Cola Lata', price: 7 },
      {
        id: 'beb-refri-lata',
        name: 'Refri Lata',
        price: 6,
        description: 'Pepsi ou Guaraná Antarctica.',
      },
      {
        id: 'beb-refri-lata-zero',
        name: 'Refri Lata Zero',
        price: 7,
        description: 'Pepsi ou Guaraná Antarctica.',
      },
    ],
  },
];

export const PASTEL_ADDONS: AddonGroup[] = [
  {
    title: 'Proteínas',
    items: [
      {
        id: 'add-prot-terra',
        name: 'Carne, Frango, Carne do Sol ou Calabresa',
        price: 8,
      },
      {
        id: 'add-prot-mar',
        name: 'Camarão, Siri, Aratu, Polvo ou Bacalhau',
        price: 10,
      },
    ],
  },
  {
    title: 'Queijos e Cremosos',
    items: [
      {
        id: 'add-queijo-mussarela',
        name: 'Mussarela, Presunto ou Requeijão',
        price: 5,
      },
      {
        id: 'add-queijo-cream',
        name: 'Cream Cheese',
        price: 8,
      },
    ],
  },
  {
    title: 'Complementos',
    items: [
      {
        id: 'add-comp-classicos',
        name: 'Milho, Azeitona ou Passas',
        price: 2,
      },
      {
        id: 'add-comp-banana',
        name: 'Banana-da-Terra',
        price: 3,
      },
      {
        id: 'add-comp-tomate',
        name: 'Tomate e Cebola Amanteigada',
        price: 1,
      },
    ],
  },
];

export const ALL_CATALOG_ITEMS: MenuProduct[] = [
  ...MENU_TOPICS.flatMap((topic) =>
    topic.items.map((item) => ({
      ...item,
      name:
        topic.id === 'bolinhos'
          ? `Bolinho ${item.name} (6 un.)`
          : topic.id === 'petiscos'
            ? `${item.name} (6 un.)`
            : topic.id === 'porcao-pastel'
              ? `Porção Pastel ${item.name} (10 un.)`
              : topic.id === 'pastel-grande'
                ? `Pastel Grande ${item.name}`
                : item.name,
    }))
  ),
  ...PASTEL_ADDONS.flatMap((group) => group.items),
];
