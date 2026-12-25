"use strict";
// Discover a published quotum Windows installer from GitHub Releases.
// Never trust an arbitrary download URL supplied in API data.
(async () => {
  const button = document.getElementById("windows-download");
  const status = document.getElementById("download-status");
  if (!button || !status) return;
  const filename = "quotum-windows-x64-setup.exe";
  const base = "https://github.com/uberfap/quotum/releases/";
  try {
    const response = await fetch("https://api.github.com/repos/uberfap/quotum/releases?per_page=30", {
      credentials: "omit",
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(6000)
    });
    if (!response.ok) return;
    const releases = await response.json();
    if (!Array.isArray(releases)) return;
    const eligible = releases
      .filter(
        (release) =>
          release &&
          release.draft === false &&
          typeof release.tag_name === "string" &&
          /^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(release.tag_name) &&
          typeof release.published_at === "string" &&
          Number.isFinite(Date.parse(release.published_at)) &&
          Array.isArray(release.assets) &&
          release.assets.some(
            (asset) =>
              asset &&
              asset.name === filename &&
              asset.state === "uploaded" &&
              asset.size > 0
          )
      )
      .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));
    const release = eligible[0];
    if (!release) return;
    button.href = base + "download/" + release.tag_name + "/" + filename;
    button.textContent = "Download Windows installer ↓";
    status.textContent =
      release.tag_name +
      (release.prerelease ? " · Prerelease" : "") +
      " · Windows x64 · Verify SHA256SUMS.txt";
    const badge = document.getElementById("installer-release");
    if (badge) {
      badge.href = base + "tag/" + release.tag_name;
      badge.textContent = release.tag_name;
    }
  } catch {
    // Retain the normal GitHub Releases link if offline, rate-limited, or no release is published yet.
  }
})();
