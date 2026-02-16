
import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  Shield, Globe, Zap, Settings, Activity, Signal, Play, Square, Info, Cpu, RefreshCw, ChevronRight 
} from 'lucide-react';
import { Carrier, ConnectionStatus, NetworkStats, Server } from '../types';
import { SERVERS } from '../constants';
import { analyzeConnection } from '../services/geminiService';

interface DashboardProps {
  status: ConnectionStatus;
  onToggle: () => void;
  carrier: Carrier;
  setCarrier: (c: Carrier) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ status, onToggle, carrier, setCarrier }) => {
  const [stats, setStats] = useState<NetworkStats>({
    download: 0,
    upload: 0,
    ping: 0,
    dataUsed: '0 MB'
  });
  const [chartData, setChartData] = useState<any[]>([]);
  const [selectedServer, setSelectedServer] = useState<Server>(SERVERS[0]);
  const [aiReport, setAiReport] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (status === 'connected') {
      const interval = setInterval(() => {
        const newDown = Math.floor(Math.random() * 25) + 5;
        const newUp = Math.floor(Math.random() * 8) + 2;
        setStats(prev => ({
          ...prev,
          download: newDown,
          upload: newUp,
          ping: Math.floor(Math.random() * 20) + 40,
        }));
        
        setChartData(prev => [...prev.slice(-14), { time: new Date().toLocaleTimeString().slice(-5), val: newDown }].filter(Boolean));
      }, 2000);

      // Trigger AI Analysis
      analyzeConnection(carrier, selectedServer.name).then(setAiReport);

      return () => clearInterval(interval);
    } else {
      setStats({ download: 0, upload: 0, ping: 0, dataUsed: '0 MB' });
      setChartData([]);
      setAiReport('');
    }
  }, [status, carrier, selectedServer]);

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-24 px-4 space-y-6">
      
      {/* Header Info */}
      <div className="flex justify-between items-center mt-6">
        <div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
            Victória Net
          </h1>
          <p className="text-xs text-gray-400 flex items-center gap-1">
            <Signal size={12} className={status === 'connected' ? 'text-green-500' : 'text-red-500'} />
            {status.toUpperCase()} • {carrier} Network
          </p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="p-2 bg-slate-800/50 rounded-full border border-slate-700">
          <Settings size={20} className="text-slate-400" />
        </button>
      </div>

      {/* Main Connection Circle */}
      <div className="flex flex-col items-center justify-center py-10 relative">
        <div className={`relative w-48 h-48 rounded-full flex items-center justify-center transition-all duration-700 ${
          status === 'connected' ? 'bg-green-500/10 active-glow border-4 border-green-500' : 
          status === 'connecting' ? 'bg-yellow-500/10 border-4 border-yellow-500 animate-pulse' : 
          'bg-slate-800 border-4 border-slate-700'
        }`}>
          <div className="flex flex-col items-center">
            {status === 'disconnected' ? (
              <Shield size={64} className="text-slate-500 mb-2" />
            ) : status === 'connecting' ? (
              <RefreshCw size={64} className="text-yellow-500 animate-spin mb-2" />
            ) : (
              <Zap size={64} className="text-green-500 mb-2" />
            )}
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              {status}
            </span>
          </div>
        </div>
        
        <button 
          onClick={onToggle}
          disabled={status === 'connecting'}
          className={`mt-10 px-12 py-4 rounded-2xl font-bold text-lg shadow-xl transition-all active:scale-95 ${
            status === 'connected' 
              ? 'bg-red-500/10 text-red-500 border border-red-500/20' 
              : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white'
          }`}
        >
          {status === 'connected' ? 'PARAR CONEXÃO' : 'INICIAR TÚNEL'}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-panel p-4 rounded-3xl flex flex-col items-center">
          <span className="text-gray-500 text-xs font-medium uppercase mb-1">Download</span>
          <span className="text-xl font-bold text-blue-400">{stats.download} <small className="text-[10px]">Mbps</small></span>
        </div>
        <div className="glass-panel p-4 rounded-3xl flex flex-col items-center">
          <span className="text-gray-500 text-xs font-medium uppercase mb-1">Upload</span>
          <span className="text-xl font-bold text-cyan-400">{stats.upload} <small className="text-[10px]">Mbps</small></span>
        </div>
      </div>

      {/* Real-time Chart */}
      {status === 'connected' && (
        <div className="glass-panel p-4 rounded-3xl h-40">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="val" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVal)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Server & Carrier Select */}
      <div className="space-y-4">
        <div className="flex gap-2">
            <button 
                onClick={() => setCarrier(Carrier.UNITEL)}
                className={`flex-1 py-3 px-4 rounded-2xl border transition-all ${carrier === Carrier.UNITEL ? 'bg-orange-600/20 border-orange-500 text-orange-200' : 'bg-slate-800/50 border-slate-700 text-slate-400'}`}
            >
                Unitel
            </button>
            <button 
                onClick={() => setCarrier(Carrier.AFRICELL)}
                className={`flex-1 py-3 px-4 rounded-2xl border transition-all ${carrier === Carrier.AFRICELL ? 'bg-purple-600/20 border-purple-500 text-purple-200' : 'bg-slate-800/50 border-slate-700 text-slate-400'}`}
            >
                Africell
            </button>
        </div>

        <div className="glass-panel p-5 rounded-3xl">
          <h3 className="text-sm font-semibold text-gray-400 mb-4 flex items-center gap-2">
            <Globe size={16} /> Localização do Servidor
          </h3>
          <div className="space-y-2">
            {SERVERS.slice(0, 3).map(server => (
              <div 
                key={server.id} 
                onClick={() => setSelectedServer(server)}
                className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${selectedServer.id === server.id ? 'bg-blue-600/20 border border-blue-500/50' : 'hover:bg-slate-800'}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{server.flag}</span>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{server.name}</span>
                    <span className="text-[10px] text-gray-500">{server.country}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-green-500">
                  <Activity size={10} /> {server.latency}ms
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Intelligence Box */}
      {aiReport && (
        <div className="glass-panel p-5 rounded-3xl border-l-4 border-l-blue-500">
           <div className="flex items-center gap-2 mb-2">
            <Cpu size={18} className="text-blue-400" />
            <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest">IA Core Diagnosis</h4>
           </div>
           <p className="text-xs text-gray-300 leading-relaxed italic">
            "{aiReport}"
           </p>
        </div>
      )}

      {/* Settings Modal (Simplified) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6 backdrop-blur-sm">
           <div className="glass-panel w-full max-w-md p-8 rounded-[40px] shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Configurações</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-500">Fechar</button>
              </div>
              <div className="space-y-6">
                 <div className="flex justify-between items-center">
                    <span className="text-sm">Túnel de App Inteiro</span>
                    <div className="w-12 h-6 bg-blue-600 rounded-full relative">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-sm">Compressão de Dados</span>
                    <div className="w-12 h-6 bg-slate-700 rounded-full relative">
                        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                 </div>
                 <div className="flex justify-between items-center">
                    <span className="text-sm">Protocolo</span>
                    <span className="text-xs text-blue-400 font-mono">HYSTERIA-V2</span>
                 </div>
                 <div className="pt-4 border-t border-slate-700 text-center">
                    <p className="text-[10px] text-slate-500">Victória Net v4.2.1 • build 2025</p>
                    <p className="text-[10px] text-slate-600 mt-1">Made with Precision for Angola</p>
                 </div>
              </div>
           </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
