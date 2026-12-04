/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import Game3D from './components/Game3D';
import { OfflineIndicator } from './components/PWAInstallButton';
import { portalAds } from './utils/portalAds';
import { useGameStore } from './store';
import { musicManager } from './utils/musicManager';

export default function App() {
  useEffect(() => {
    portalAds.gameReady();

    if (!Capacitor.isNativePlatform()) return;

    const backListener = CapacitorApp.addListener('backButton', () => {
      const { status, setStatus, togglePause } = useGameStore.getState();
      if (status === 'playing' || status === 'paused') {
        togglePause();
      } else if (status === 'levels') {
        setStatus('difficulty');
      } else if (status === 'difficulty' || status === 'gameover' || status === 'levelcomplete') {
        setStatus('start');
      } else {
        CapacitorApp.exitApp();
      }
    });

    const stateListener = CapacitorApp.addListener('appStateChange', ({ isActive }) => {
      musicManager.setForceMuted(!isActive);
      if (!isActive) {
        const { status, togglePause } = useGameStore.getState();
        if (status === 'playing') {
          togglePause();
        }
      }
    });

    return () => {
      backListener.then((h) => h.remove()).catch(() => {});
      stateListener.then((h) => h.remove()).catch(() => {});
    };
  }, []);

  return (
    <main
      id="app-root"
      onContextMenu={(e) => e.preventDefault()}
      className="w-full h-full min-h-[100dvh] h-[100dvh] relative overflow-hidden bg-[#050510] select-none touch-none"
    >
      <Game3D />
      <OfflineIndicator />
    </main>
  );
}
