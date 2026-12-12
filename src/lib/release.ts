export const REPO = 'https://github.com/Skydope/OpenGrab';
const dl = (asset: string) => `${REPO}/releases/latest/download/${asset}`;

export type Platform = 'windows' | 'mac' | 'linux';

// Los enlaces usan /releases/latest/download: siempre apuntan a la última versión
// aunque la landing no se reconstruya. La API solo aporta versión y tamaños.
export const ASSETS = {
  windows: 'OpenGrab-Setup.exe',
  mac: 'OpenGrab-macos.zip',
  linux: 'OpenGrab-x86_64.AppImage',
  portable: 'OpenGrab-portable.zip',
} as const;

// Respaldo si la API de GitHub falla al hacer el build (rate limit, sin red).
const FALLBACK = {
  version: 'v1.12.0',
  sizes: { windows: 58226011, mac: 71278491, linux: 149693632, portable: 76030946 } as Record<keyof typeof ASSETS, number>,
};

async function fetchLatest() {
  try {
    const res = await fetch('https://api.github.com/repos/Skydope/OpenGrab/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data: { tag_name: string; assets: { name: string; size: number }[] } = await res.json();
    const sizes = { ...FALLBACK.sizes };
    for (const key of Object.keys(ASSETS) as (keyof typeof ASSETS)[]) {
      const asset = data.assets.find((a) => a.name === ASSETS[key]);
      if (asset) sizes[key] = asset.size;
    }
    return { version: data.tag_name, sizes };
  } catch (err) {
    console.warn(`[release] usando datos de respaldo: ${(err as Error).message}`);
    return FALLBACK;
  }
}

const latest = await fetchLatest();

const mb = (bytes: number) => `${Math.round(bytes / 1_000_000)} MB`;

export const release = {
  version: latest.version,
  all: `${REPO}/releases`,
  portable: { href: dl(ASSETS.portable), size: mb(latest.sizes.portable) },
  platforms: (['windows', 'mac', 'linux'] as Platform[]).map((id) => ({
    id,
    href: dl(ASSETS[id]),
    size: mb(latest.sizes[id]),
  })),
};
