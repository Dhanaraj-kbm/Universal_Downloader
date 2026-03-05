const express = require("express");
const cors = require("cors");
const ytdlp = require("yt-dlp-exec");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

/*
Test endpoint
*/
app.get("/", (req, res) => {
    res.json({ message: "Universal Downloader API running" });
});

/*
Platform detection
*/
app.post("/detect", async (req, res) => {
    try {
        const { url } = req.body;

        const info = await ytdlp(url, {
            dumpSingleJson: true,
            skipDownload: true
        });

        res.json({
            title: info.title,
            platform: info.extractor_key,
            duration: info.duration,
            thumbnail: info.thumbnail
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/*
Download endpoint
*/
app.post("/download", async (req, res) => {
    try {
        const { url } = req.body;

        await ytdlp(url, {
            output: "../downloads/%(title)s.%(ext)s"
        });

        res.json({ status: "download completed" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});