const path = require('path');
const { mergeAudios } = require('../utils/audioMerger');
const { loopAudio } = require('../utils/audioLooper');

exports.mergeAudioFiles = async (req, res) => {
    try {
        const audioFiles = req.files['audios'] || [];

        if (audioFiles.length < 2) {
            return res.status(400).json({ error: 'Please provide at least two MP3 files to merge.' });
        }

        const outputFileName = `merged-audio-${Date.now()}.mp3`;
        const outputPath = path.join(__dirname, '../uploads', outputFileName);

        // Call the util to merge audios
        await mergeAudios(audioFiles.map(f => f.path), outputPath);

        // Return the download link
        res.json({
            success: true,
            audioUrl: `http://localhost:3000/uploads/${outputFileName}`
        });

    } catch (error) {
        console.error('Error merging audio:', error);
        res.status(500).json({ error: 'Failed to merge audio', details: error.message });
    }
};

exports.loopAudioFile = async (req, res) => {
    try {
        const audioFile = req.files['audio'] ? req.files['audio'][0] : null;
        const duration = parseInt(req.body.duration); // in minutes

        if (!audioFile) {
            return res.status(400).json({ error: 'Please provide an MP3 file.' });
        }
        if (!duration || duration <= 0) {
            return res.status(400).json({ error: 'Please submit a valid duration in minutes.' });
        }

        const outputFileName = `looped-audio-${Date.now()}.mp3`;
        const outputPath = path.join(__dirname, '../uploads', outputFileName);

        await loopAudio(audioFile.path, duration, outputPath);

        res.json({
            success: true,
            audioUrl: `http://localhost:3000/uploads/${outputFileName}`
        });

    } catch (error) {
        console.error('Error looping audio:', error);
        res.status(500).json({ error: 'Failed to loop audio', details: error.message });
    }
}
