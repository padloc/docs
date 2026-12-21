const { createHash } = require("crypto");
const { readFileSync } = require("fs");
const path = require("path");

function version(file) {
    return createHash("sha256")
        .update(readFileSync(path.join(__dirname, "..", "assets", file)))
        .digest("hex")
        .slice(0, 12);
}

module.exports = () => ({
    favicon: version("img/favicon.png"),
    faviconDark: version("img/favicon-dark.png"),
    styles: version("css/docs.css"),
    fonts: version("css/fonts.css"),
    icons: version("css/padloc-icons.css"),
    script: version("docs.js"),
});
