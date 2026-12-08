import { copyFile, mkdir, writeFile } from 'node:fs/promises';

const backendUrl = String(process.env.RENDER_BACKEND_URL || '').trim().replace(/\/+$/, '');
if (!/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(backendUrl)) {
  throw new Error('Set RENDER_BACKEND_URL to the HTTPS origin of the Render web service.');
}

const config = 'window.WORSHIPCHORD_CONFIG = Object.freeze({ apiBase: ' + JSON.stringify(backendUrl) + ' });\n';
const output = new URL('../dist/', import.meta.url);
await mkdir(output, { recursive: true });
for (const file of ['index.html', 'app.js', 'styles.css', 'service-worker.js', 'manifest.webmanifest', 'icon.svg']) {
  await copyFile(new URL('../' + file, import.meta.url), new URL(file, output));
}
const illustrations = ['note-welcome.svg', 'note-library.svg', 'note-today.svg', 'note-group.svg', 'note-search.svg'];
const illustrationsOutput = new URL('illustrations/', output);
await mkdir(illustrationsOutput, { recursive: true });
for (const file of illustrations) {
  await copyFile(new URL('../illustrations/' + file, import.meta.url), new URL(file, illustrationsOutput));
}
await mkdir(new URL('vendor/', output), { recursive: true });
await copyFile(new URL('../vendor/lucide.min.js', import.meta.url), new URL('vendor/lucide.min.js', output));
await writeFile(new URL('runtime-config.js', output), config, 'utf8');
console.log('Generated Vercel runtime config for ' + backendUrl);
