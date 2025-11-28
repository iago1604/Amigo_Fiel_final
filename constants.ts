import { Pet, PetType } from './types';

export const MOCK_PETS: Pet[] = [
  {
    id: 1,
    name: "Paçoca",
    type: PetType.DOG,
    breed: "Vira-lata Caramelo",
    age: "2 anos",
    gender: "Macho",
    size: "Médio",
    description: "Um vira-lata caramelo enérgico e amoroso. Adora brincar de buscar e é ótimo com crianças.",
    traits: ["Enérgico", "Amigável", "Leal"],
    imageUrl: "https://picsum.photos/id/237/600/600",
    adopted: false
  },
  {
    id: 2,
    name: "Luna",
    type: PetType.CAT,
    breed: "Siamês",
    age: "1 ano",
    gender: "Fêmea",
    size: "Pequeno",
    description: "Uma dama misteriosa e elegante. Ela gosta de cantos silenciosos e luz do sol.",
    traits: ["Calma", "Independente", "Carinhosa"],
    imageUrl: "https://picsum.photos/id/40/600/600",
    adopted: false
  },
  {
    id: 3,
    name: "Thor",
    type: PetType.DOG,
    breed: "Golden Retriever",
    age: "4 anos",
    gender: "Macho",
    size: "Grande",
    description: "O gigante mais gentil que você vai conhecer. Perfeito para famílias e adora nadar.",
    traits: ["Gentil", "Brincalhão", "Inteligente"],
    imageUrl: "https://picsum.photos/id/1025/600/600",
    adopted: false
  },
  {
    id: 4,
    name: "Mia",
    type: PetType.CAT,
    breed: "Rajado",
    age: "6 meses",
    gender: "Fêmea",
    size: "Pequeno",
    description: "Uma gatinha curiosa que mexe em tudo. Precisa de muitos brinquedos e atenção.",
    traits: ["Curiosa", "Ativa", "Brincalhona"],
    imageUrl: "https://picsum.photos/id/219/600/600",
    adopted: false
  },
  {
    id: 5,
    name: "Bob",
    type: PetType.DOG,
    breed: "Bulldog",
    age: "5 anos",
    gender: "Macho",
    size: "Médio",
    description: "Bob ama cochilos e petiscos. Ele é um companheiro de baixa energia procurando um sofá para deitar.",
    traits: ["Preguiçoso", "Amoroso", "Engraçado"],
    imageUrl: "https://picsum.photos/id/1062/600/600",
    adopted: false
  },
  {
    id: 6,
    name: "Pipoca",
    type: PetType.OTHER,
    breed: "Coelho",
    age: "1 ano",
    gender: "Fêmea",
    size: "Pequeno",
    description: "Um coelho branco fofinho que ama cenouras e carinho suave.",
    traits: ["Quieta", "Macia", "Fofa"],
    imageUrl: "https://picsum.photos/id/582/600/600",
    adopted: false
  },
  {
    id: 7,
    name: "Max",
    type: PetType.DOG,
    breed: "Pastor Alemão",
    age: "3 anos",
    gender: "Macho",
    size: "Grande",
    description: "Altamente inteligente e treinável. Precisa de um dono ativo que goste de trilhas.",
    traits: ["Inteligente", "Protetor", "Ativo"],
    imageUrl: "https://picsum.photos/id/169/600/600",
    adopted: false
  },
  {
    id: 8,
    name: "Whiskers",
    type: PetType.CAT,
    breed: "Persa",
    age: "4 anos",
    gender: "Macho",
    size: "Médio",
    description: "Um rei peludo que exige a melhor comida. Muito carinhoso quando confia em você.",
    traits: ["Peludo", "Majestoso", "Calmo"],
    imageUrl: "https://picsum.photos/id/659/600/600",
    adopted: false
  }
];