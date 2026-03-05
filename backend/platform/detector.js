const { execFile } = require("child_process");

async function detectPlatform(url) {
    return new Promise((resolve, reject) => {
        execFile(
            "yt-dlp",
            ["--dump-single-json", "--skip-download", url],
            (err, stdout) => {
                if (err) return reject(err);

                const meta = JSON.parse(stdout);

                resolve({
                    platform: meta.extractor_key,
                    title: meta.title,
                    duration: meta.duration,
                    thumbnail: meta.thumbnail
                });
            }
        );
    });
}

module.exports = { detectPlatform };