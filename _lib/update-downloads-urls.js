const fs = require("fs");
const path = require("path");

const downloadsFilePath = path.join(__dirname, "..", "_data", "downloads.json");

const [version, assetListPath] = process.argv.slice(2);
if (!version || !/^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/.test(version) || !assetListPath) {
    throw new Error("Usage: update-downloads-urls.js <version> <release-assets.json>");
}

const { assets } = JSON.parse(fs.readFileSync(assetListPath, "utf8"));
const filenames = new Set(assets.map(({ name }) => name));
const existingDownloads = JSON.parse(fs.readFileSync(downloadsFilePath, "utf8"));
const releaseUrl = `https://github.com/padloc/padloc/releases/download/v${version}`;

function desktopDownload(title, icon, filenamesByPreference, { optional = false } = {}) {
    const filename = filenamesByPreference
        .map((suffix) => `padloc_${version}_${suffix}`)
        .find((name) => filenames.has(name));
    if (filename) {
        return { title, type: "desktop", icon, url: `${releaseUrl}/${filename}`, version };
    }
    if (!optional) {
        throw new Error(`The release is missing a download for ${title}`);
    }
    return existingDownloads.find((download) => download.title === title);
}

const packages = {
    android: `padloc_${version}_android.apk`,
    chrome: `padloc_${version}_web-extension_chrome.crx`,
};
const downloads = [
    desktopDownload("Padloc for Mac (Apple Silicon)", "apple", ["macos_tauri_aarch64.dmg"], { optional: true }),
    desktopDownload("Padloc for Mac (Intel)", "apple", ["macos_tauri_x86_64.dmg", "macos_tauri_x64.dmg"]),
    desktopDownload("Padloc for Windows", "windows", ["windows_tauri_x64.msi"]),
    desktopDownload("Padloc for Linux (amd64, AppImage)", "linux", ["linux_tauri_amd64.AppImage"]),
    desktopDownload("Padloc for Linux (amd64, Deb Package)", "linux", ["linux_tauri_amd64.deb"]),
    ...existingDownloads
        .filter(({ type }) => type !== "desktop")
        .map((download) => {
            const filename = packages[download.icon];
            if (filename && download.url.endsWith(path.extname(filename)) && filenames.has(filename)) {
                return { ...download, url: `${releaseUrl}/${filename}`, version };
            }
            return download;
        }),
].filter(Boolean);

fs.writeFileSync(downloadsFilePath, JSON.stringify(downloads, null, 4) + "\n", "utf-8");

console.log(`${downloadsFilePath} file updated.`);

process.exit(0);
