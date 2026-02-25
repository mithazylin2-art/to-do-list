
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://mithazylin2-art.github.io/to-do-list/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/to-do-list"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 477, hash: 'fab3e677268267732f1266903fc80eb65ea7d72df8fad68922ad93b88edb8194', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 990, hash: 'aa095c2f5f9d097d42a7a4d1e103d915d2f39d13e2e2d1dd2227f672730ab249', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 23514, hash: 'cf0a5e24431f1d7498a74368a9235d97642ac7a52c5d72f5fd488056679a454c', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
