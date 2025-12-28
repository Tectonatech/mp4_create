const express = require('express');
const router = express.Router();
const upload = require('../config/multerConfig');
const { createVideo } = require('../controllers/videoController');
const { mergeAudioFiles, loopAudioFile } = require('../controllers/audioController');

// Expect 'audio' (1 file) and 'images' (multiple files)
router.post('/create-video', upload.fields([{ name: 'audio', maxCount: 1 }, { name: 'images', maxCount: 50 }]), createVideo);

// Expect 'audios' (multiple files)
router.post('/merge-audio', upload.fields([{ name: 'audios', maxCount: 20 }]), mergeAudioFiles);

// Expect 'audio' (1 file) and body 'duration'
router.post('/loop-audio', upload.fields([{ name: 'audio', maxCount: 1 }]), loopAudioFile);


module.exports = router;
