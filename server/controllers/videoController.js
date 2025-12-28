const path = require('path');
const fs = require('fs');
const { generateVideo } = require('../utils/videoGenerator');

exports.createVideo = async (req, res) => {
    try {
        const audioFile = req.files['audio'] ? req.files['audio'][0] : null;
        const imageFiles = req.files['images'] || [];

        if (!audioFile || imageFiles.length === 0) {
            return res.status(400).json({ error: 'Please provide one MP3 file and at least one image.' });
        }

        const outputFileName = `output-${Date.now()}.mp4`;
        const outputPath = path.join(__dirname, '../uploads', outputFileName);

        // Call the util to generate video
        await generateVideo(audioFile.path, imageFiles.map(f => f.path), outputPath);

        // Return the download link
        res.json({
            success: true,
            videoUrl: `http://localhost:3000/uploads/${outputFileName}`
        });

    } catch (error) {
        console.error('Error creating video:', error);
        res.status(500).json({ error: 'Failed to create video', details: error.message });
    }
};
