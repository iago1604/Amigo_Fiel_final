import React, { useState } from 'react';
import { X, Sparkles, Loader2, PawPrint } from 'lucide-react';
import { Pet, MatchResult } from '../types';
import { findBestPetMatch } from '../services/geminiService';

interface AIMatcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  pets: Pet[];
  onSelectPet: (petId: number) => void;
}

export const AIMatcherModal: React.FC<AIMatcherModalProps> = ({ isOpen, onClose, pets, onSelectPet }) => {
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState<MatchResult[] | null>(null);

  if (!isOpen) return null;

  const handleMatch = async () => {
    if (!userInput.trim()) return;
    setLoading(true);
    setMatches(null);
    try {
      const result = await findBestPetMatch(userInput, pets);
      setMatches(result.matches);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const matchedPetsWithData = matches?.map(match => {
    const pet = pets.find(p => p.id === match.petId);
    return { ...match, pet };
  }).filter(item => item.pet !== undefined);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-brand-orange p-6 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6" />
            <h2 className="text-2xl font-bold">Match Perfeito com IA</h2>
          </div>
          <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition">
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {!matches && !loading && (
            <div className="space-y-4">
              <p className="text-gray-600 text-lg">
                Conte-nos sobre seu estilo de vida, sua casa e o que você procura em um companheiro. Nossa IA analisará suas necessidades e encontrará o pet perfeito para você!
              </p>
              <textarea
                className="w-full h-32 p-4 border-2 border-gray-200 rounded-xl focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 outline-none resize-none transition"
                placeholder="Ex: Moro em um apartamento pequeno, trabalho de casa e quero um gato calmo. Ou: Tenho um quintal grande, 3 filhos e quero um cachorro ativo para correr."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
              />
              <button
                onClick={handleMatch}
                disabled={!userInput.trim()}
                className="w-full bg-brand-orange text-white font-bold py-4 rounded-xl hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2 shadow-lg"
              >
                Encontrar meu Companheiro <PawPrint size={20} />
              </button>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <Loader2 className="h-12 w-12 text-brand-orange animate-spin" />
              <p className="text-gray-500 font-medium">Analisando compatibilidade...</p>
            </div>
          )}

          {matches && matchedPetsWithData && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800">Encontramos {matches.length} matches!</h3>
                <button 
                  onClick={() => setMatches(null)}
                  className="text-sm text-brand-orange font-semibold hover:underline"
                >
                  Tentar Novamente
                </button>
              </div>

              <div className="grid gap-4">
                {matchedPetsWithData.map((item) => (
                  <div 
                    key={item.petId} 
                    className="border border-gray-100 rounded-xl p-4 flex gap-4 hover:shadow-lg transition cursor-pointer bg-white group hover:border-brand-orange/30"
                    onClick={() => {
                        onSelectPet(item.petId);
                        onClose();
                    }}
                  >
                    <img 
                      src={item.pet!.imageUrl} 
                      alt={item.pet!.name} 
                      className="w-24 h-24 object-cover rounded-lg bg-gray-100"
                    />
                    <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="font-bold text-lg group-hover:text-brand-orange transition">{item.pet!.name}</h4>
                                <p className="text-sm text-gray-500">{item.pet!.breed} • {item.pet!.age}</p>
                            </div>
                            <div className="bg-orange-100 text-brand-orange text-xs font-bold px-2 py-1 rounded-full">
                                {item.compatibilityScore}% Match
                            </div>
                        </div>
                        <p className="mt-2 text-sm text-gray-600 leading-relaxed italic">
                            "{item.matchReason}"
                        </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};