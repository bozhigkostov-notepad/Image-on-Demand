import React, { useState } from 'react';
import { AppStatus, GeneratedImage, MarketingMedium } from './types';
import { APP_TITLE } from './constants';
import { generateMarketingVisual, editGeneratedVisual } from './services/geminiService';
import ImageUpload from './components/ImageUpload';
import MediumSelector from './components/MediumSelector';
import ResultDisplay from './components/ResultDisplay';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [productImage, setProductImage] = useState<string | null>(null);
  const [generatedVisual, setGeneratedVisual] = useState<GeneratedImage | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleProductImageSelect = (base64: string) => {
    setProductImage(base64);
    setGeneratedVisual(null);
    setError(null);
  };

  const handleGenerate = async (medium: MarketingMedium) => {
    if (!productImage) {
      setError("Please upload a product image first.");
      return;
    }

    try {
      setStatus(AppStatus.GENERATING);
      setError(null);
      
      const resultUrl = await generateMarketingVisual(productImage, medium.prompt);
      
      if (resultUrl) {
        const newVisual: GeneratedImage = {
          id: Math.random().toString(36).substring(7),
          url: resultUrl,
          mediumId: medium.id,
          prompt: medium.prompt,
          timestamp: Date.now()
        };
        setGeneratedVisual(newVisual);
        setHistory(prev => [newVisual, ...prev]);
      } else {
        throw new Error("No image was returned from the AI model.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to generate visualization. Please try again.");
    } finally {
      setStatus(AppStatus.IDLE);
    }
  };

  const handleEdit = async (id: string, prompt: string) => {
    if (!generatedVisual) return;

    try {
      setStatus(AppStatus.EDITING);
      setError(null);

      const resultUrl = await editGeneratedVisual(generatedVisual.url, prompt);
      
      if (resultUrl) {
        const updatedVisual = {
          ...generatedVisual,
          url: resultUrl,
          timestamp: Date.now()
        };
        setGeneratedVisual(updatedVisual);
        setHistory(prev => [updatedVisual, ...prev.filter(item => item.id !== id)]);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to refine the image. Please try again.");
    } finally {
      setStatus(AppStatus.IDLE);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center p-4 md:p-8 selection:bg-indigo-500/30">
      {/* Header */}
      <header className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            {APP_TITLE}
          </h1>
          <p className="text-slate-400 text-lg">Consistent marketing mockups powered by Gemini 2.5 Flash Image.</p>
        </div>
        <div className="flex items-center gap-3 glass px-5 py-2.5 rounded-full border-indigo-500/20">
          <div className={`w-3 h-3 rounded-full ${status === AppStatus.IDLE ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-yellow-500 animate-pulse shadow-[0_0_8px_rgba(234,179,8,0.6)]'}`}></div>
          <span className="text-sm font-medium text-slate-300">
            {status === AppStatus.IDLE ? 'System Ready' : 
             status === AppStatus.GENERATING ? 'Generating Visual...' : 
             status === AppStatus.EDITING ? 'Processing Edit...' : 'Status Check'}
          </span>
        </div>
      </header>

      <main className="w-full max-w-6xl space-y-12 pb-20">
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
            <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            <p>{error}</p>
          </div>
        )}

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 sticky top-8">
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-1 text-white">1. Source Product</h2>
              <p className="text-sm text-slate-400">Upload a clear photo of your product or logo.</p>
            </div>
            <ImageUpload onImageSelected={handleProductImageSelect} currentImage={productImage} />
          </div>

          <div className="lg:col-span-8">
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-1 text-white">2. Select Placement</h2>
              <p className="text-sm text-slate-400">Choose where you want to see your product visualized.</p>
            </div>
            <MediumSelector 
              onSelect={handleGenerate} 
              disabled={!productImage || status !== AppStatus.IDLE} 
            />
            
            {!productImage && (
              <div className="mt-8 p-12 glass border-dashed border-2 border-slate-700 rounded-3xl text-center group hover:border-indigo-500/50 transition-colors">
                <p className="text-slate-500 group-hover:text-slate-400 transition-colors">Upload a product photo to unlock placement options.</p>
              </div>
            )}
          </div>
        </section>

        {generatedVisual && (
          <section className="w-full pt-12 border-t border-slate-800 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="mb-8 flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-bold text-white">Your Visualization</h2>
                <p className="text-slate-400">Refine details with AI or export for your campaign.</p>
              </div>
              <button 
                onClick={() => window.print()}
                className="text-sm text-slate-400 hover:text-white flex items-center gap-2 transition-colors px-4 py-2 hover:bg-slate-800 rounded-lg"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                Print Preview
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <div className="max-w-md mx-auto w-full">
                <ResultDisplay 
                  image={generatedVisual} 
                  onEdit={handleEdit} 
                  isEditing={status === AppStatus.EDITING} 
                />
              </div>
              
              <div className="glass p-8 rounded-3xl space-y-6">
                <h3 className="text-xl font-bold text-white">Mockup Details</h3>
                <div className="space-y-4">
                  <div className="flex justify-between py-2 border-b border-slate-800">
                    <span className="text-slate-400">Medium</span>
                    <span className="text-slate-200 font-medium capitalize">
                      {generatedVisual.mediumId}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-800">
                    <span className="text-slate-400">Generated</span>
                    <span className="text-slate-200 font-medium">{new Date(generatedVisual.timestamp).toLocaleTimeString()}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-800">
                    <span className="text-slate-400">AI Model</span>
                    <span className="text-indigo-400 font-mono text-xs">gemini-2.5-flash-image</span>
                  </div>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                  <p className="text-xs text-slate-500 mb-2 uppercase tracking-tighter font-bold">Base Prompt Context</p>
                  <p className="text-sm text-slate-300 italic">"{generatedVisual.prompt}"</p>
                </div>
                
                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={() => {
                       const link = document.createElement('a');
                       link.href = generatedVisual.url;
                       link.download = `marketmorph-${generatedVisual.mediumId}.png`;
                       link.click();
                    }}
                    className="flex-1 bg-white text-slate-950 px-6 py-3 rounded-xl font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
                  >
                    Download PNG
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {history.length > 1 && (
          <section className="w-full pt-12 border-t border-slate-800">
             <div className="mb-6">
                <h2 className="text-xl font-bold text-white">Recent Generations</h2>
                <p className="text-sm text-slate-400">Compare your product across different mediums.</p>
             </div>
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {history.map((item) => (
                  <button 
                    key={item.id} 
                    onClick={() => setGeneratedVisual(item)}
                    className={`group relative aspect-square rounded-xl overflow-hidden border transition-all ${generatedVisual?.id === item.id ? 'border-indigo-500 ring-2 ring-indigo-500/50' : 'border-slate-800 hover:border-indigo-500/50'}`}
                  >
                    <img src={item.url} className={`w-full h-full object-cover transition-all duration-500 ${generatedVisual?.id === item.id ? 'grayscale-0' : 'grayscale group-hover:grayscale-0'}`} />
                    <div className="absolute inset-0 bg-indigo-900/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                       <span className="text-white text-xs font-bold px-2 py-1 bg-black/60 rounded">View</span>
                    </div>
                  </button>
                ))}
             </div>
          </section>
        )}
      </main>

      <footer className="w-full max-w-6xl py-8 border-t border-slate-900 text-center text-slate-500 text-xs flex flex-col items-center gap-4">
        <div className="flex gap-6">
          <span>GDPR Compliant</span>
          <span>Terms of Service</span>
          <span>Privacy Policy</span>
        </div>
        <p>&copy; 2024 {APP_TITLE}. Built for high-performance marketing visual generation.</p>
      </footer>
    </div>
  );
};

export default App;