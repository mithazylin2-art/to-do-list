
export default {
  basePath: 'https://mithazylin2-art.github.io/to-do-list',
  allowedHosts: [],
  supportedLocales: {
  "en-US": ""
},
  entryPoints: {
    '': () => import('./main.server.mjs')
  },
};
