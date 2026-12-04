import React, { useState } from 'react';
import { Download, Smartphone, WifiOff } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { usePWAInstall, useOnlineStatus } from '../hooks/usePWAInstall';
import { soundFX } from '../utils/audio';
import { useGameStore } from '../store';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const isMuted = useGameStore((s) => s.isMuted);
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Hide inside native Android/iOS Capacitor shell or if already installed
  if (Capacitor.isNativePlatform() || isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        id="pwa-install-btn"
        onClick={(e) => {
          e.stopPropagation();
          soundFX.playClick(isMuted);
          install();
        }}
        className="flex items-center gap-1.5 px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-emerald-950/50 backdrop-blur-md border border-emerald-400/80 text-emerald-300 hover:bg-emerald-400 hover:text-black transition-all shadow-[0_0_15px_rgba(52,211,153,0.35)] text-xs font-black tracking-wider cursor-pointer active:scale-95"
        title="Install Neon Rider 3D as an App"
      >
        <Download size={15} />
        <span className="hidden sm:inline">INSTALL APP</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          id="pwa-ios-install-btn"
          onClick={(e) => {
            e.stopPropagation();
            soundFX.playClick(isMuted);
            setShowIOSGuide(true);
          }}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-950/50 backdrop-blur-md border border-emerald-400/70 text-emerald-300 hover:bg-emerald-400 hover:text-black transition-all text-xs font-black tracking-wider cursor-pointer active:scale-95"
        >
          <Smartphone size={15} />
          <span className="hidden sm:inline">INSTALL</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl bg-[#090b1c] border-2 border-cyan-400 p-6 text-white shadow-[0_0_40px_rgba(0,240,255,0.4)]"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-black text-cyan-300 mb-2">Install Neon Rider 3D</h3>
              <p className="text-sm text-gray-300 font-sans leading-relaxed">
                1. Tap the <strong>Share</strong> button in Safari.<br />
                2. Scroll down and tap <strong>Add to Home Screen</strong>.
              </p>
              <button
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full py-2.5 rounded-xl bg-cyan-500 text-black font-black text-xs tracking-wider uppercase cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  // Do not show offline toast inside native offline-bundled APK
  if (isOnline || Capacitor.isNativePlatform()) return null;

  return (
    <div className="fixed bottom-3 left-3 z-50 flex items-center gap-2 rounded-xl bg-amber-950/90 border border-amber-400/70 px-3 py-1.5 text-[11px] font-sans font-semibold text-amber-200 shadow-lg backdrop-blur-md pointer-events-none">
      <WifiOff size={13} className="text-amber-400 animate-pulse" />
      <span>Offline Mode — Local progress saved</span>
    </div>
  );
};
