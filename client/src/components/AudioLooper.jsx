import React, { useState, useCallback } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import CustomAudioPlayer from './CustomAudioPlayer';

const Dropzone = ({ onDrop, file }) => {
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'audio/mpeg': ['.mp3'] },
        multiple: false,
    });

    return (
        <div className="mb-6">
            <div
                {...getRootProps()}
                className={`p-8 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 backdrop-blur-sm
          ${isDragActive
                        ? 'border-indigo-400 bg-indigo-500/10 scale-[1.02]'
                        : 'border-slate-600 bg-slate-800/50 hover:border-slate-400 hover:bg-slate-700/50'
                    }`}
            >
                <input {...getInputProps()} />
                <div className="text-center">
                    <p className="text-lg font-medium text-slate-200">Upload MP3 to Loop</p>
                    <p className="text-sm text-slate-400 mt-2">
                        {isDragActive ? "Drop the file here..." : "Drag 'n' drop or click to select"}
                    </p>
                </div>
            </div>

            <AnimatePresence>
                {file && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-between bg-slate-700/80 px-4 py-3 rounded-lg border border-slate-600 mt-4"
                    >
                        <span className="text-indigo-200 text-sm truncate">{file.name}</span>
                        <span className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function AudioLooper() {
    const [audioFile, setAudioFile] = useState(null);
    const [duration, setDuration] = useState(60); // Default 60 minutes
    const [audioUrl, setAudioUrl] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const onDrop = useCallback(acceptedFiles => {
        if (acceptedFiles.length > 0) setAudioFile(acceptedFiles[0]);
    }, []);

    const handleLoop = async () => {
        if (!audioFile) {
            setError("Please select an audio file.");
            return;
        }
        if (duration <= 0) {
            setError("Please enter a valid duration.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setAudioUrl(null);

        const formData = new FormData();
        formData.append('audio', audioFile);
        formData.append('duration', duration);

        try {
            const response = await axios.post('/api/loop-audio', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (response.data.success) {
                setAudioUrl(response.data.audioUrl);
            } else {
                setError("Failed to loop audio.");
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || "An unexpected error occurred.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-white">MP3 Looper</h2>
                <p className="text-slate-400">Extend your track to any duration.</p>
            </div>

            <Dropzone onDrop={onDrop} file={audioFile} />

            <div className="flex flex-col items-center gap-6 pt-2">
                <div className="w-full max-w-xs">
                    <label className="block text-sm font-medium text-slate-300 mb-2">Target Duration (Minutes)</label>
                    <input
                        type="number"
                        value={duration}
                        onChange={(e) => setDuration(parseInt(e.target.value) || 0)}
                        className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
                        min="1"
                    />
                </div>

                <button
                    onClick={handleLoop}
                    disabled={isLoading || !audioFile}
                    className={`
            px-10 py-4 rounded-2xl font-bold text-lg shadow-2xl transition-all transform w-full md:w-auto
            ${isLoading
                            ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 hover:scale-[1.02] hover:shadow-cyan-500/25 ring-1 ring-white/10'
                        }
          `}
                >
                    {isLoading ? "Looping..." : "Loop Audio"}
                </button>
            </div>

            {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-200 rounded-xl text-center">
                    {error}
                </div>
            )}

            {audioUrl && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-8 bg-slate-800/80 p-1 rounded-3xl border border-slate-700/50 shadow-2xl backdrop-blur-xl"
                >
                    <div className="bg-slate-900/60 rounded-[22px] p-6 border border-white/5">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                                Looped Audio Ready
                            </h2>
                            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-medium rounded-full border border-emerald-500/20">
                                Success
                            </span>
                        </div>

                        <CustomAudioPlayer
                            src={audioUrl}
                            onDownload={() => {
                                const link = document.createElement('a');
                                link.href = audioUrl;
                                link.download = `looped_audio_${Date.now()}.mp3`;
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                            }}
                        />
                    </div>
                </motion.div>
            )}
        </div>
    );
}
