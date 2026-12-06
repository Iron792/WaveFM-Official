import { useEffect, useState } from 'react';
import { FALLBACK_RELEASE, LINKS, type ReleaseInfo } from '../data/wavefm';

interface GitHubAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  name?: string;
  published_at?: string;
  html_url?: string;
  assets?: GitHubAsset[];
}

function formatBytesToMb(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return FALLBACK_RELEASE.apkSize;
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB APK`;
}

function formatDate(isoDate?: string): string {
  if (!isoDate) return FALLBACK_RELEASE.publishedAt;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return FALLBACK_RELEASE.publishedAt;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRelease() {
      try {
        const res = await fetch(LINKS.latestReleaseApi, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) return;
        const data = (await res.json()) as GitHubReleaseResponse;
        const apkAsset = data.assets?.find((asset) =>
          asset.name.toLowerCase().endsWith('.apk')
        );

        const tag = data.tag_name || FALLBACK_RELEASE.tagName;
        setRelease({
          tagName: tag,
          name: data.name?.trim() || `WaveFM ${tag} — Open Source Release`,
          publishedAt: formatDate(data.published_at),
          apkSize: apkAsset ? formatBytesToMb(apkAsset.size) : FALLBACK_RELEASE.apkSize,
          downloadUrl: apkAsset?.browser_download_url || data.html_url || FALLBACK_RELEASE.downloadUrl,
          releaseUrl: data.html_url || FALLBACK_RELEASE.releaseUrl,
          highlights: FALLBACK_RELEASE.highlights,
          isLive: true,
        });
      } catch {
        // Keep clean static fallback on network/rate-limit error
      }
    }

    fetchRelease();
    return () => controller.abort();
  }, []);

  return release;
}
