# Bundled third-party software

The generated browser artifact `../client.js` bundles the following libraries
for syntax highlighting, Markdown parsing, and HTML sanitization. They are not
loaded from a CDN and are not separate runtime dependencies the user installs.

| Package | Version | License | Source |
|---|---|---|---|
| [highlight.js](https://github.com/highlightjs/highlight.js) | 11.13.0 | BSD-3-Clause | `highlight.js/lib/core`, `highlight.js/lib/languages/javascript` |
| [marked](https://github.com/markedjs/marked) | 18.4.2 | MIT | `marked` |
| [DOMPurify](https://github.com/cure53/DOMPurify) | 3.5.2 | MPL-2.0 OR Apache-2.0 | `dompurify` |

The build tool esbuild is used only at development time to produce the bundle;
it is not included in the artifact. The complete license texts of the bundled
libraries are kept beside this file.
