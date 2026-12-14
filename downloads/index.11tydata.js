const platforms = {
    desktop: { apple: "macOS", windows: "Windows", linux: "Linux" },
    mobile: { apple: "iOS", android: "Android" },
    extension: { chrome: "Chromium", firefox: "Firefox" },
};

const stores = { apple: "App Store", android: "Google Play", chrome: "Chrome Web Store", firefox: "Firefox Add-ons" };

const isPackage = (url) => /\.(apk|crx)$/.test(url);

function buildLabel({ icon, title, url, type }) {
    if (isPackage(url)) return title;
    if (type !== "desktop") return stores[icon] || title;
    const filename = url.split("/").pop();
    const format = filename.split(".").pop().toLowerCase();
    const formats = {
        msi: "MSI installer",
        deb: "Debian package",
        appimage: "AppImage",
    };
    if (icon === "apple" && format === "dmg") return /arm64|aarch64/.test(filename) ? "Apple silicon" : "Intel";
    return formats[format] || title;
}

function groupDownloads(downloads) {
    const groups = new Map();
    for (const download of downloads) {
        const { icon, type, title, version, url } = download;
        const key = type + "-" + icon;
        if (!groups.has(key)) groups.set(key, { icon, type, name: platforms[type]?.[icon] || title, builds: [] });
        const group = groups.get(key);
        group.builds.push({
            url,
            version,
            x64: /amd64|x86_64|x64/.test(title + " " + url),
            label: buildLabel(download),
            external: type !== "desktop" && !isPackage(url),
        });
    }
    for (const group of groups.values()) {
        if (group.icon !== "apple" && group.builds.every((b) => b.x64)) group.arch = "x64";
        const first = group.builds[0].version;
        if (group.builds.every((b) => b.version === first)) group.version = first;
    }
    return [...groups.values()];
}

module.exports = { eleventyComputed: { downloadGroups: ({ downloads }) => groupDownloads(downloads) } };
