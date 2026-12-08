const { readFileSync, writeFileSync } = require('node:fs');
const { resolve } = require('node:path');
const CleanCSS = require('clean-css');

const files = ['blueimp-gallery.css', 'blueimp-gallery-indicator.css', 'blueimp-gallery-video.css'];
const inputs = Object.fromEntries(files.map((file) => ['css/' + file, { styles: readFileSync('css/' + file, 'utf8') }]));
const css = new CleanCSS({ compatibility: 'ie7', sourceMap: true, rebaseTo: resolve('css') }).minify(inputs);

if (css.errors.length) throw new Error(css.errors.join('\n'));

writeFileSync('css/blueimp-gallery.min.css', css.styles + '\n/*# sourceMappingURL=blueimp-gallery.min.css.map */\n');
writeFileSync('css/blueimp-gallery.min.css.map', css.sourceMap.toString());
