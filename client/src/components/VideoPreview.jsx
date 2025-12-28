import React from 'react';
import { motion } from 'framer-motion';

export default function VideoPreview({ videoUrl }) {
    if (!videoUrl) return null;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-xl backdrop-blur-lg"
        >
            <h2 className="text-xl font-semibold text-white mb-4">Your Video is Ready!</h2>

            <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-2xl mb-6 relative group">
                <video
                    src={videoUrl}
                    controls
                    className="w-full h-full object-contain"
                />
            </div>

            <a
                href={videoUrl}
                download
                className="inline-flex items-center justify-center w-full py-4 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-bold rounded-xl shadow-lg transition-all transform hover:scale-[1.02]"
            >
                Download Video
            </a>
        </motion.div>
    );
}
