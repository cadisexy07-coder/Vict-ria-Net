
import React from 'react';
import { Server } from './types';

export const SERVERS: Server[] = [
  { id: 'smart', name: 'Smart Selection', country: 'Auto', latency: 45, flag: '🌐' },
  { id: 'pt-1', name: 'Portugal Premium', country: 'PT', latency: 52, flag: '🇵🇹' },
  { id: 'br-1', name: 'Brasil Turbo', country: 'BR', latency: 120, flag: '🇧🇷' },
  { id: 'us-1', name: 'USA East', country: 'US', latency: 145, flag: '🇺🇸' },
  { id: 'de-1', name: 'Germany Core', country: 'DE', latency: 68, flag: '🇩🇪' },
  { id: 'za-1', name: 'South Africa', country: 'ZA', latency: 35, flag: '🇿🇦' },
];

export const APP_NAME = "Victória Net";
