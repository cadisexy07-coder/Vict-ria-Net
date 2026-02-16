
export enum Carrier {
  UNITEL = 'Unitel',
  AFRICELL = 'Africell'
}

export interface NetworkStats {
  download: number;
  upload: number;
  ping: number;
  dataUsed: string;
}

export interface Server {
  id: string;
  name: string;
  country: string;
  latency: number;
  flag: string;
}

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected';
