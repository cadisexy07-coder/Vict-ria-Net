
import React, { useState, useEffect } from 'react';
import { Shield, LayoutGrid, Info, Zap } from 'lucide-react';
import Dashboard from './components/Dashboard';
import { Carrier, ConnectionStatus } from './types';

const App: React.FC = () => {
  const [status, setStatus] = useState<ConnectionStatus>('disconnected');
  const [carrier, setCarrier] = useState<Carrier>(Carrier.UNITEL);
  const [activeTab, setActiveTab] = useState<'home' | 'stats' | 'about'>('home');

  const handleToggle = () => {
    if (status === 'disconnected') {
      setStatus('connecting');
      setTimeout(() => {
        setStatus('connected');
      }, 3000);
    } else if (status === 'connected') {
      setStatus('disconnected');
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-lg mx-auto bg-slate-950 text-slate-100 overflow-hidden">
      {/* Content Area */}
      <main className="flex-1 overflow-hidden">
        {activeTab === 'home' && (
          <Dashboard 
            status={status} 
            onToggle={handleToggle} 
            carrier={carrier} 
            setCarrier={setCarrier} 
          />
        )}
        
        {activeTab === 'stats' && (
          <div className="p-8 space-y-6">
            <h2 className="text-2xl font-bold">Estatísticas de Uso</h2>
            <div className="glass-panel p-6 rounded-3xl space-y-4">
                <div className="flex justify-between">
                    <span className="text-slate-400">Total Enviado</span>
                    <span className="font-bold">142.5 MB</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-slate-400">Total Recebido</span>
                    <span className="font-bold">2.1 GB</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-slate-400">Tempo Conectado</span>
                    <span className="font-bold">04:21:55</span>
                </div>
            </div>
            <div className="bg-blue-600/10 border border-blue-500/20 p-6 rounded-3xl">
                <p className="text-xs text-blue-300">Dica Victória Net: O uso do protocolo Hydra otimiza a conexão em redes Unitel com sinal fraco.</p>
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="p-8 flex flex-col items-center text-center space-y-6">
            <div className="w-24 h-24 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-3xl flex items-center justify-center shadow-2xl">
                <Shield size={48} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold">Victória Net</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              O Victória Net é uma ferramenta de tunelamento avançada desenhada especificamente para os usuários de Angola. 
              Nossa tecnologia permite ultrapassar barreiras de rede nas operadoras Unitel e Africell com latência mínima.
            </p>
            <div className="space-y-2 w-full">
                <div className="p-4 bg-slate-900 rounded-2xl flex items-center gap-3 text-left">
                    <div className="p-2 bg-green-500/20 rounded-lg"><Zap size={18} className="text-green-500" /></div>
                    <div>
                        <p className="text-sm font-bold">Zero-Rating Support</p>
                        <p className="text-[10px] text-slate-500">Compatível com pacotes de redes sociais.</p>
                    </div>
                </div>
                <div className="p-4 bg-slate-900 rounded-2xl flex items-center gap-3 text-left">
                    <div className="p-2 bg-blue-500/20 rounded-lg"><Shield size={18} className="text-blue-500" /></div>
                    <div>
                        <p className="text-sm font-bold">Criptografia Militar</p>
                        <p className="text-[10px] text-slate-500">Seus dados protegidos de ponta a ponta.</p>
                    </div>
                </div>
            </div>
          </div>
        )}
      </main>

      {/* Navigation Bar */}
      <nav className="glass-panel border-t border-slate-800 px-6 py-4 flex justify-between items-center fixed bottom-0 left-0 right-0 max-w-lg mx-auto z-40">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-blue-400' : 'text-slate-500'}`}
        >
          <Zap size={22} />
          <span className="text-[10px] font-medium">CONEXÃO</span>
        </button>
        <button 
          onClick={() => setActiveTab('stats')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'stats' ? 'text-blue-400' : 'text-slate-500'}`}
        >
          <LayoutGrid size={22} />
          <span className="text-[10px] font-medium">DADOS</span>
        </button>
        <button 
          onClick={() => setActiveTab('about')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'about' ? 'text-blue-400' : 'text-slate-500'}`}
        >
          <Info size={22} />
          <span className="text-[10px] font-medium">SOBRE</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
