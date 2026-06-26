import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.welhome.app',
  appName: 'Welhome',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
}

export default config
