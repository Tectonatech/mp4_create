import React, { useState, useCallback } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';

const Dropzone = ({ onDrop, files }) => {
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'audio/mpeg': ['.mp3'] },
        multiple: true,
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
                    <p className="text-lg font-medium text-slate-200">Upload Multiple MP3 Files</p>
                    <p className="text-sm text-slate-400 mt-2">
                        {isDragActive ? "Drop the files here..." : "Drag 'n' drop to reorder listed files"}
                    </p>
                </div>
            </div>

            <AnimatePresence>
                {files.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col gap-2 mt-4"
                    >
                        <p className="text-sm text-slate-400 mb-2">Files will be merged in this order:</p>
                        {files.map((file, index) => (
                            <div key={index} className="flex items-center justify-between bg-slate-700/80 px-4 py-3 rounded-lg border border-slate-600">
                                <span className="text-indigo-200 text-sm truncate">{index + 1}. {file.name}</span>
                                <span className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function AudioMerger() {
    const [audioFiles, setAudioFiles] = useState([]);
    const [audioUrl, setAudioUrl] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const onDrop = useCallback(acceptedFiles => {
        // Append new files to existing list
        setAudioFiles(prev => [...prev, ...acceptedFiles]);
    }, []);

    const handleMerge = async () => {
        if (audioFiles.length < 2) {
            setError("Please select at least two audio files to merge.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setAudioUrl(null);

        const formData = new FormData();
        audioFiles.forEach(file => {
            formData.append('audios', file);
        });

        try {
            const response = await axios.post('/api/merge-audio', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (response.data.success) {
                setAudioUrl(response.data.audioUrl);
            } else {
                setError("Failed to merge audio.");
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
                <h2 className="text-2xl font-bold text-white">Audio Merger</h2>
                <p className="text-slate-400">Combine multiple MP3 clips into one seamless track.</p>
            </div>

            <Dropzone onDrop={onDrop} files={audioFiles} />

            <div className="flex flex-col items-center gap-4 pt-4">
                <button
                    onClick={() => setAudioFiles([])}
                    className="text-sm text-slate-500 hover:text-red-400 transition-colors"
                >
                    Clear All Files
                </button>

                <button
                    onClick={handleMerge}
                    disabled={isLoading || audioFiles.length < 2}
                    className={`
            px-10 py-4 rounded-2xl font-bold text-lg shadow-2xl transition-all transform w-full md:w-auto
            ${isLoading
                            ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-400 hover:to-rose-500 hover:scale-[1.02] hover:shadow-pink-500/25 ring-1 ring-white/10'
                        }
          `}
                >
                    {isLoading ? "Merging..." : "Merge Audio Files"}
                </button>
            </div>

            {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-200 rounded-xl text-center">
                    {error}
                </div>
            )}

            {audioUrl && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-8 bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-xl backdrop-blur-lg"
                >
                    <h2 className="text-xl font-semibold text-white mb-4">Merged Audio Ready!</h2>
                    <audio controls src={audioUrl} className="w-full mb-6" />
                    <a
                        href={audioUrl}
                        download
                        className="inline-flex items-center justify-center w-full py-4 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-bold rounded-xl shadow-lg transition-all transform hover:scale-[1.02]"
                    >
                        Download Audio
                    </a>
                </motion.div>
            )}
        </div>
    );
}
