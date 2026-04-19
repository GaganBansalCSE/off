import { defineConfig } from 'vite';
import { visualEdits } from 'vite-plugin-visual-edits';

export default defineConfig(async () => {
  const editsPlugin = await visualEdits();
  return {
    plugins: [editsPlugin],
  };
});