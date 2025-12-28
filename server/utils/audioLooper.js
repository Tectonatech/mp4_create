const ffmpeg = require('fluent-ffmpeg');
const path = require('path');

exports.loopAudio = (audioPath, targetDurationMinutes, outputPath) => {
    return new Promise((resolve, reject) => {
        if (!audioPath) {
            return reject(new Error("No audio file provided"));
        }

        // 1. Get input duration
        ffmpeg.ffprobe(audioPath, (err, metadata) => {
            if (err) return reject(err);

            const inputDuration = metadata.format.duration; // seconds
            if (!inputDuration) return reject(new Error("Could not determine audio duration"));

            const minTargetSeconds = targetDurationMinutes * 60;

            // Calculate how many FULL loops are needed to meet or exceed the target duration.
            // Example: Input = 10s, Target = 25s.
            // Ceil(25/10) = 3 loops. Total duration = 30s.
            const loopsRequired = Math.ceil(minTargetSeconds / inputDuration);
            const actualDuration = loopsRequired * inputDuration;

            // ffmpeg -stream_loop {N} loops the input N times. 
            // So total plays = N + 1.
            // We want 'loopsRequired' plays, so we set stream_loop to loopsRequired - 1.
            const streamLoopCount = loopsRequired - 1;

            console.log(`Input duration: ${inputDuration}s`);
            console.log(`Min Target: ${minTargetSeconds}s`);
            console.log(`Loops Required: ${loopsRequired} (stream_loop ${streamLoopCount})`);
            console.log(`New Actual Duration: ${actualDuration}s`);

            ffmpeg()
                .input(audioPath)
                .inputOptions([
                    `-stream_loop ${streamLoopCount}`
                ])
                .outputOptions([
                    '-c copy'
                ])
                .save(outputPath)
                .on('end', () => {
                    console.log('Audio loop finished');
                    resolve(outputPath);
                })
                .on('error', (err) => {
                    console.error('ffmpeg Audio Loop Error:', err);
                    reject(err);
                });
        });
    });
};
