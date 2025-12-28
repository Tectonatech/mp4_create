const ffmpeg = require('fluent-ffmpeg');
const fs = require('fs');
const path = require('path');

exports.mergeAudios = (audioPaths, outputPath) => {
    return new Promise((resolve, reject) => {
        if (!audioPaths || audioPaths.length === 0) {
            return reject(new Error("No audio files provided"));
        }

        // Create a temporary text file for the concat demuxer
        const listFileName = `audios-${Date.now()}.txt`;
        const listFilePath = path.join(path.dirname(outputPath), listFileName);

        let fileContent = '';
        audioPaths.forEach(audio => {
            const safePath = audio.replace(/\\/g, '/');
            fileContent += `file '${safePath}'\n`;
        });

        fs.writeFileSync(listFilePath, fileContent);
        console.log(`Created audio list at ${listFilePath}`);

        ffmpeg()
            .input(listFilePath)
            .inputOptions([
                '-f concat',
                '-safe 0'
            ])
            .outputOptions([
                '-c copy' // Direct stream copy for speed and quality preservation
            ])
            .save(outputPath)
            .on('end', () => {
                console.log('Audio merge finished');
                try { fs.unlinkSync(listFilePath); } catch (e) { }
                resolve(outputPath);
            })
            .on('error', (err) => {
                console.error('ffmpeg Audio Merge Error:', err);
                try { fs.unlinkSync(listFilePath); } catch (e) { }
                reject(err);
            });
    });
};
