import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';

const Dropzone = ({ onDrop, accept, label, files, multiple = false }) => {
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept,
        multiple,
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
                    <p className="text-lg font-medium text-slate-200">{label}</p>
                    <p className="text-sm text-slate-400 mt-2">
                        {isDragActive ? "Drop the files here..." : "Drag 'n' drop or click to select"}
                    </p>
                </div>
            </div>

            <AnimatePresence>
                {files.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex flex-wrap gap-2 mt-2"
                    >
                        {files.map((file, index) => (
                            <div key={index} className="bg-slate-700/80 px-3 py-1.5 rounded-full text-xs text-indigo-200 border border-slate-600 truncate max-w-[200px]">
                                {file.name}
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function FileUpload({ onAudioSelected, onImagesSelected, audioFile, imageFiles }) {
    const onAudioDrop = useCallback(acceptedFiles => {
        if (acceptedFiles?.length) onAudioSelected(acceptedFiles[0]);
    }, [onAudioSelected]);

    const onImagesDrop = useCallback(acceptedFiles => {
        if (acceptedFiles?.length) onImagesSelected(acceptedFiles);
    }, [onImagesSelected]);

    return (
        <div className="w-full max-w-2xl mx-auto space-y-8">
            <Dropzone
                onDrop={onAudioDrop}
                accept={{ 'audio/mpeg': ['.mp3'] }}
                label="1. Upload MP3 Audio"
                files={audioFile ? [audioFile] : []}
            />

            <Dropzone
                onDrop={onImagesDrop}
                accept={{ 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] }}
                label="2. Upload Images (Loop)"
                files={imageFiles}
                multiple={true}
            />
        </div>
    );
}
