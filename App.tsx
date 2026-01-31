
import React, { useState, useMemo } from 'react';
import { GameCategory } from './types';
import { GAMES } from './constants';
import Navbar from './components/Navbar';
import GameCard from './components/GameCard';
import GamePlayer from './components/GamePlayer';

const App = () => {
  const [selectedGame, setSelectedGame] = useState(null);
  const [activeCategory, setActiveCategory] = useState(GameCategory.ALL);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGames = useMemo(() => {
    return GAMES.filter(game => {
      const matchesCategory = activeCategory === GameCategory.ALL || game.category === activeCategory;
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            game.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleGameClick = (game) => {
    setSelectedGame(game);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setSelectedGame(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        searchQuery={searchQuery} 
        onSearchChange={setSearchQuery} 
        onLogoClick={handleBackToHome}
      />

      <main className="flex-1">
        {selectedGame ? (
          <GamePlayer game={selectedGame} onBack={handleBackToHome} />
        ) : (
          <div className="max-w-7xl mx-auto px-4 py-8 sm:px-8">
            <header className="mb-12">
              <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                Play Any Game, <span className="text-indigo-500">Anywhere.</span>
              </h1>
              <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
                Experience ultra-fast loading speeds and a curated selection of the best browser-based games, all completely unblocked.
              </p>
            </header>

            <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar mb-8">
              {Object.values(GameCategory).map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap border ${
                    activeCategory === category 
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white hover:border-slate-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {filteredGames.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredGames.map((game) => (
                  <GameCard 
                    key={game.id} 
                    game={game} 
                    onClick={handleGameClick} 
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-dashed border-slate-800">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-slate-700 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-bold text-slate-300">No games found</h3>
                <p className="text-slate-500 mt-2">Try adjusting your search or category filters.</p>
                <button 
                  onClick={() => {setSearchQuery(''); setActiveCategory(GameCategory.ALL);}}
                  className="mt-6 px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="bg-slate-950 border-t border-slate-900 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-lg font-extrabold text-white">NEXUSGAMES</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <a href="#" className="text-sm text-slate-500 hover:text-indigo-400 transition-colors">About Us</a>
            <a href="#" className="text-sm text-slate-500 hover:text-indigo-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-slate-500 hover:text-indigo-400 transition-colors">Contact Support</a>
            <a href="#" className="text-sm text-slate-500 hover:text-indigo-400 transition-colors">Submit a Game</a>
          </div>
          <p className="text-sm text-slate-600">
            &copy; 2024 Nexus Games Portal. Built for the community.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
