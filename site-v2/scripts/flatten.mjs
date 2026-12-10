// Post-build: flatten "foo.html/index.html" directories (from pages named foo.html.astro)
// into plain "foo.html" files so GitHub Pages serves the exact legacy URLs without redirects.
import { copyFileSync, mkdirSync, readdirSync, statSync, renameSync, rmdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (!statSync(p).isDirectory()) continue;
    if (entry.endsWith('.html')) {
      const tmp = p + '.__flat__';
      renameSync(join(p, 'index.html'), tmp);
      rmdirSync(p);
      renameSync(tmp, p);
      console.log('flattened', p);
    } else {
      walk(p);
    }
  }
}
walk('dist');

// The repository root owns these public URLs. Include them in every build so
// local preview and Pages use the same artifact as the static checkout.
for (const file of [
  'CNAME', 'robots.txt', 'sitemap.xml', 'llms.txt', 'zv3b5baeaa1acbf7b7a86ae64b.txt',
  'cases/index.html', 'recovery.html', 'report.html',
]) {
  const destination = join('dist', file);
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(join('..', file), destination);
}
