
import React, { useState } from 'react';

const GamePlayer = ({ game, onBack }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className={`flex flex-col h-full bg-slate-950 ${isFullscreen ? 'fixed inset-0 z-[100]' : ''}`}>
      <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-4">
          {!isFullscreen && (
            <button 
              onClick={onBack}
              className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
          )}
          <div>
            <h2 className="text-xl font-bold text-white leading-tight">{game.title}</h2>
            {!isFullscreen && <span className="text-xs text-indigo-400 font-medium tracking-wider uppercase">{game.category}</span>}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={toggleFullscreen}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-semibold transition-colors text-slate-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          </button>
          {isFullscreen && (
             <button 
             onClick={onBack}
             className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg text-sm font-semibold transition-colors text-white"
           >
             Exit Game
           </button>
          )}
        </div>
      </div>

      <div className="flex-1 relative bg-black flex items-center justify-center">
        <iframe
          src={game.iframeUrl}
          title={game.title}
          className="w-full h-full border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>

      {!isFullscreen && (
        <div className="p-8 bg-slate-900">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-white mb-2">About {game.title}</h3>
            <p className="text-slate-400 leading-relaxed">
              {game.description} This is an unblocked version hosted directly in your browser. No downloads or installations required. Enjoy high-performance gameplay with minimal latency.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
               <div className="bg-slate-800 px-4 py-3 rounded-xl border border-slate-700">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Status</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-slate-200">Online & Ready</span>
                  </div>
               </div>
               <div className="bg-slate-800 px-4 py-3 rounded-xl border border-slate-700">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Speed</span>
                  <span className="text-sm font-semibold text-slate-200">Optimized</span>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GamePlayer;
