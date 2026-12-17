import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.daylightplanner.app',
  appName: 'Daylight',
  webDir: 'dist',
  ios: {
    contentInset: 'automatic'
  }
};

export default config;


