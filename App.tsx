import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AIMatcherModal } from './components/AIMatcherModal';
import { MOCK_PETS } from './constants';
import { Pet, PetType } from './types';
import { Filter, Search, ArrowRight, CheckCircle, Quote, HeartHandshake, Gift, X } from 'lucide-react';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<PetType | 'Todos'>('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [isMatchModalOpen, setIsMatchModalOpen] = useState(false);
  const [selectedPetId, setSelectedPetId] = useState<number | null>(null);
  const [activeActionModal, setActiveActionModal] = useState<'donate' | 'volunteer' | null>(null);

  // Filter logic
  const filteredPets = MOCK_PETS.filter(pet => {
    const matchesCategory = selectedCategory === 'Todos' || pet.type === selectedCategory;
    const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          pet.breed.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const selectedPet = selectedPetId ? MOCK_PETS.find(p => p.id === selectedPetId) : null;

  const handleNavigate = (sectionId: string) => {
    setSelectedPetId(null);
    // Use setTimeout to allow the UI to switch back to List view before scrolling
    setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-brand-light text-brand-black relative">
      
      <Header 
        onOpenMatch={() => setIsMatchModalOpen(true)} 
        onNavigate={handleNavigate}
      />

      <AIMatcherModal 
        isOpen={isMatchModalOpen} 
        onClose={() => setIsMatchModalOpen(false)}
        pets={MOCK_PETS}
        onSelectPet={(id) => setSelectedPetId(id)}
      />

      {/* Action Modal (Donate/Volunteer) */}
      {activeActionModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setActiveActionModal(null)}></div>
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center scale-100 animate-in zoom-in-95 duration-200">
                <button 
                    onClick={() => setActiveActionModal(null)} 
                    className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 hover:text-gray-700 transition"
                >
                    <X size={20} />
                </button>
                
                {activeActionModal === 'donate' ? (
                    <>
                        <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Gift className="text-brand-orange h-10 w-10" />
                        </div>
                        <h3 className="text-2xl font-black text-brand-black mb-3">Doar Ração & Suprimentos</h3>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Obrigado pelo interesse! Aceitamos doações em nossa sede ou contribuições via PIX para compra de ração.
                        </p>
                        <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl mb-6">
                            <p className="text-xs text-gray-500 uppercase font-bold mb-1">Chave PIX (Email)</p>
                            <p className="text-lg font-mono text-brand-black font-bold select-all">doacao@petconnect.com</p>
                        </div>
                        <button 
                            onClick={() => setActiveActionModal(null)} 
                            className="w-full bg-brand-orange text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition shadow-lg shadow-orange-200"
                        >
                            Entendi, vou ajudar!
                        </button>
                    </>
                ) : (
                    <>
                       <div className="w-20 h-20 bg-brand-black rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                            <HeartHandshake className="h-10 w-10" />
                        </div>
                        <h3 className="text-2xl font-black text-brand-black mb-3">Seja um Voluntário</h3>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Precisamos muito de ajuda! Buscamos passeadores de cães, fotógrafos e apoio em eventos de adoção aos finais de semana.
                        </p>
                        <div className="space-y-3">
                            <a href="mailto:voluntarios@petconnect.com" className="block w-full bg-brand-black text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition shadow-lg">
                                Enviar Email
                            </a>
                            <button 
                                onClick={() => setActiveActionModal(null)}
                                className="block w-full text-gray-500 font-semibold py-2 hover:text-brand-black transition"
                            >
                                Voltar
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-grow">
        
        {/* Detail View */}
        {selectedPet ? (
          <div className="animate-fade-in max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <button 
              onClick={() => setSelectedPetId(null)}
              className="mb-6 text-gray-500 hover:text-brand-orange flex items-center gap-2 font-medium transition"
            >
              ← Voltar para lista
            </button>
            
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
              <div className="h-96 md:h-auto relative">
                <img src={selectedPet.imageUrl} alt={selectedPet.name} className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center bg-white">
                <div className="flex items-center gap-3 mb-2">
                    <span className="bg-brand-orange/10 text-brand-orange px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                        {selectedPet.type}
                    </span>
                    {selectedPet.adopted && (
                        <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-bold uppercase">
                            Adotado
                        </span>
                    )}
                </div>
                <h1 className="text-4xl md:text-5xl font-black mb-4 text-brand-black">{selectedPet.name}</h1>
                <p className="text-xl text-gray-500 mb-6">{selectedPet.breed} • {selectedPet.age} • {selectedPet.gender}</p>
                
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                    {selectedPet.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                    {selectedPet.traits.map(trait => (
                        <span key={trait} className="bg-orange-50 text-brand-orange border border-orange-100 px-4 py-2 rounded-lg font-medium">
                            {trait}
                        </span>
                    ))}
                </div>

                <div className="flex gap-4 mt-auto">
                    <button className="flex-1 bg-brand-orange hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-orange-200">
                        Adotar {selectedPet.name}
                    </button>
                    <button className="px-6 py-4 border-2 border-gray-200 rounded-xl hover:border-brand-orange hover:text-brand-orange font-bold transition">
                        Compartilhar
                    </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Listing View */
          <>
            {/* Hero */}
            <div id="hero" className="bg-gradient-to-b from-orange-100/60 to-brand-light text-brand-black relative overflow-hidden border-b border-orange-100">
                <div className="absolute top-0 right-0 w-2/3 h-full bg-brand-orange/5 transform skew-x-12 translate-x-20 rounded-bl-3xl"></div>
                
                {/* Decorative Elements */}
                <div className="absolute top-10 left-10 w-20 h-20 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
                <div className="absolute top-0 right-10 w-20 h-20 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>

                <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="max-w-2xl">
                        <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6 tracking-tight text-brand-dark">
                            Encontre seu novo <br/><span className="text-brand-orange">melhor amigo</span>.
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 max-w-lg font-light leading-relaxed">
                            Milhares de animais estão esperando por uma família amorosa. Use nosso Match com IA para encontrar o companheiro perfeito.
                        </p>
                        <div className="flex gap-4">
                            <button 
                                onClick={() => setIsMatchModalOpen(true)}
                                className="bg-brand-orange text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-600 transition flex items-center gap-2 shadow-xl shadow-orange-200 transform hover:-translate-y-1"
                            >
                                Match com IA <CheckCircle size={20} />
                            </button>
                            <button onClick={() => handleNavigate('pets')} className="bg-white border-2 border-orange-100 text-brand-orange px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition">
                                Ver Pets
                            </button>
                        </div>
                    </div>
                    {/* Hero Image */}
                    <div className="hidden md:block w-80 h-80 bg-brand-orange rounded-full relative shadow-2xl shadow-orange-300/50 ring-8 ring-white/50">
                        <img 
                            src="https://picsum.photos/id/1025/400/400" 
                            className="absolute inset-0 w-full h-full object-cover rounded-full border-4 border-white"
                            alt="Hero Dog"
                        />
                        <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg flex items-center gap-3">
                           <div className="bg-green-100 p-2 rounded-full">
                             <CheckCircle className="text-green-600 w-6 h-6" />
                           </div>
                           <div>
                             <p className="text-xs text-gray-500 font-bold uppercase">Status</p>
                             <p className="font-bold text-brand-black">Pronto para amar</p>
                           </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Pets Section */}
            <div id="pets" className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-black text-brand-black mb-4">Nossos Amigos Peludos</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">Navegue por nossa lista de animais adoráveis esperando por um lar. Use os filtros para encontrar seu tipo preferido.</p>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
                    <div className="flex bg-white p-1 rounded-full shadow-sm border border-gray-200 overflow-x-auto max-w-full">
                        {(['Todos', PetType.DOG, PetType.CAT, PetType.OTHER] as const).map(type => (
                            <button
                                key={type}
                                onClick={() => setSelectedCategory(type)}
                                className={`px-6 py-2 rounded-full font-bold transition whitespace-nowrap ${
                                    selectedCategory === type 
                                    ? 'bg-brand-orange text-white shadow-md' 
                                    : 'text-gray-500 hover:text-brand-orange hover:bg-orange-50'
                                }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <input 
                            type="text" 
                            placeholder="Buscar por nome ou raça..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none bg-white"
                        />
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredPets.length > 0 ? (
                        filteredPets.map(pet => (
                            <div 
                                key={pet.id}
                                onClick={() => setSelectedPetId(pet.id)}
                                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-orange-200/40 hover:-translate-y-1 transition-all duration-300 border border-gray-100 cursor-pointer flex flex-col h-full"
                            >
                                <div className="h-64 overflow-hidden relative">
                                    <img 
                                        src={pet.imageUrl} 
                                        alt={pet.name} 
                                        className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider text-brand-orange shadow-sm">
                                        {pet.breed}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-2xl font-black text-brand-black group-hover:text-brand-orange transition">{pet.name}</h3>
                                        <span className="text-gray-400 font-medium text-sm">{pet.age}</span>
                                    </div>
                                    <div className="flex gap-2 mb-4 flex-wrap">
                                        {pet.traits.slice(0, 2).map(t => (
                                            <span key={t} className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded border border-orange-100">{t}</span>
                                        ))}
                                    </div>
                                    <div className="mt-auto flex items-center text-brand-orange font-bold text-sm">
                                        Conhecer {pet.name} <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition" />
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20">
                            <Filter className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-gray-600">Nenhum pet encontrado</h3>
                            <p className="text-gray-400">Tente ajustar seus filtros ou termo de busca.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Stories Section */}
            <div id="stories" className="bg-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-brand-orange font-bold tracking-widest uppercase text-sm">Finais Felizes</span>
                        <h2 className="text-4xl font-black text-brand-black mt-2">Histórias de Adoção</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-orange-50 p-8 rounded-3xl relative">
                            <Quote className="absolute top-8 left-8 text-orange-200 h-16 w-16 -z-10" />
                            <div className="flex items-center gap-4 mb-6">
                                <img src="https://picsum.photos/id/1012/100/100" alt="Ana" className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md" />
                                <div>
                                    <h4 className="font-bold text-lg">Ana & Pipoca</h4>
                                    <p className="text-sm text-gray-500">Adotado em 2023</p>
                                </div>
                            </div>
                            <p className="text-gray-700 italic leading-relaxed">
                                "Adotar a Pipoca foi a melhor decisão que já tomei. Ela trouxe tanta alegria para minha casa. O processo no PetConnect foi super simples e seguro!"
                            </p>
                        </div>
                        <div className="bg-brand-black text-white p-8 rounded-3xl relative">
                            <Quote className="absolute top-8 left-8 text-gray-700 h-16 w-16 -z-10" />
                            <div className="flex items-center gap-4 mb-6">
                                <img src="https://picsum.photos/id/1005/100/100" alt="Carlos" className="w-16 h-16 rounded-full object-cover border-2 border-brand-orange shadow-md" />
                                <div>
                                    <h4 className="font-bold text-lg">Carlos & Thor</h4>
                                    <p className="text-sm text-gray-400">Adotado em 2024</p>
                                </div>
                            </div>
                            <p className="text-gray-300 italic leading-relaxed">
                                "Eu procurava um companheiro para minhas corridas matinais e o algoritmo de Match acertou em cheio com o Thor. Somos inseparáveis agora."
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Donate Section */}
            <div id="donate" className="bg-brand-orange text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute -right-20 -top-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <HeartHandshake className="h-16 w-16 mx-auto mb-6 text-white" />
                    <h2 className="text-4xl font-black mb-6">Faça a Diferença Hoje</h2>
                    <p className="text-xl max-w-2xl mx-auto mb-10 text-orange-100">
                        Sua doação ajuda a fornecer abrigo, comida e cuidados veterinários para animais que ainda esperam por um lar.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button 
                            onClick={() => setActiveActionModal('donate')}
                            className="bg-white text-brand-orange px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition shadow-lg flex items-center justify-center gap-2 transform hover:scale-105 duration-200"
                        >
                            <Gift className="h-5 w-5" /> Doar Ração
                        </button>
                        <button 
                            onClick={() => setActiveActionModal('volunteer')}
                            className="bg-brand-black border-2 border-brand-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition flex items-center justify-center gap-2 transform hover:scale-105 duration-200"
                        >
                            Seja Voluntário
                        </button>
                    </div>
                </div>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;