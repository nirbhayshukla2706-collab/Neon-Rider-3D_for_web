import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.neonrider3d.game',
  appName: 'Neon Rider 3D',
  webDir: 'dist',
  android: {
    allowMixedContent: true,
    backgroundColor: '#050510',
  },
};

export default config;
