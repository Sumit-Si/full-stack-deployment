import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  // server: {
  //   proxy: {
  //     "/api": {
  //       target: "http://localhost:4000",    // backend url -> DEV ONLY NOT FOR PROD
  //       changeOrigin: true,   // assume or felt like that req is from the same server and port
  //     }
  //   }
  // }
});


