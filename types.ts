export enum PetType {
  DOG = 'Cão',
  CAT = 'Gato',
  OTHER = 'Outros'
}

export interface Pet {
  id: number;
  name: string;
  type: PetType;
  breed: string;
  age: string;
  gender: 'Macho' | 'Fêmea';
  size: 'Pequeno' | 'Médio' | 'Grande';
  description: string;
  traits: string[];
  imageUrl: string;
  adopted: boolean;
}

export interface MatchResult {
  petId: number;
  matchReason: string;
  compatibilityScore: number; // 0-100
}

export interface MatchResponse {
  matches: MatchResult[];
}