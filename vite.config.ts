import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  devtools:{apply:'serve',},
  plugins:[
    react(),
    babel({presets:[reactCompilerPreset()]}),
    viteSingleFile(),
  ],
})
