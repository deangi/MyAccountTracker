import { readFile, writeFile } from 'node:fs/promises';

const source = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const page = source
  .replace('</head>', '    <meta name="google-site-verification" content="jPzyG6HSEse7FGt8kD84RS0h4vsGSZ9m1lVeogKJcy8" />\n  </head>')
  .replace('</body>', '    <footer style="text-align: center"><a href="/privacy.html">Privacy Policy</a><br /><a href="/terms.html">Terms</a></footer>\n  </body>');
await writeFile(new URL('../dist/MyAccountTracker.html', import.meta.url), page);
