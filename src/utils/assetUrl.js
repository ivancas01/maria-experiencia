// Prepends the Vite base URL so assets work both locally and on GitHub Pages
export function assetUrl(path) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}
