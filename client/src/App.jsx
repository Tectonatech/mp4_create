import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import FileUpload from './components/FileUpload';
import VideoPreview from './components/VideoPreview';
import AudioMerger from './components/AudioMerger';
import AudioLooper from './components/AudioLooper';

function App() {
  const [activeTab, setActiveTab] = useState('video'); // 'video', 'audio', 'looper'

  // Video Creator State
  const [audioFile, setAudioFile] = useState(null);
  const [imageFiles, setImageFiles] = useState([]);
  const [videoUrl, setVideoUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerateVideo = async () => {
    if (!audioFile || imageFiles.length === 0) {
      setError("Please select both an audio file and at least one image.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setVideoUrl(null);

    const formData = new FormData();
    formData.append('audio', audioFile);
    imageFiles.forEach(file => {
      formData.append('images', file);
    });

    try {
      const response = await axios.post('/api/create-video', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.success) {
        setVideoUrl(response.data.videoUrl);
      } else {
        setError("Failed to create video.");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-3xl">
        <header className="text-center mb-10 space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"
          >
            VibeCreator
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-400"
          >
            Create stunning video loops, merge tracks, or extend audio instantly.
          </motion.p>
        </header>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12 flex-wrap gap-2">
          <div className="bg-slate-800/50 p-1 rounded-xl flex shadow-lg backdrop-blur-sm border border-slate-700">
            <button
              onClick={() => setActiveTab('video')}
              className={`px-4 md:px-8 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'video' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Video Creator
            </button>
            <button
              onClick={() => setActiveTab('audio')}
              className={`px-4 md:px-8 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'audio' ? 'bg-pink-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Audio Merger
            </button>
            <button
              onClick={() => setActiveTab('looper')}
              className={`px-4 md:px-8 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'looper' ? 'bg-cyan-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
            >
              MP3 Looper
            </button>
          </div>
        </div>

        <main className="space-y-8">
          <AnimatePresence mode='wait'>
            {activeTab === 'video' ? (
              <motion.div
                key="video"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <div className="space-y-8">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-white mb-2">Video Loop Creator</h2>
                    <p className="text-slate-400">Combine audio and images into a looped video.</p>
                  </div>

                  <FileUpload
                    onAudioSelected={setAudioFile}
                    onImagesSelected={setImageFiles}
                    audioFile={audioFile}
                    imageFiles={imageFiles}
                  />

                  <div className="flex justify-center pt-6">
                    <button
                      onClick={handleGenerateVideo}
                      disabled={isLoading || !audioFile || imageFiles.length === 0}
                      className={`
                                    px-10 py-4 rounded-2xl font-bold text-lg shadow-2xl transition-all transform w-full md:w-auto
                                    ${isLoading
                          ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 hover:scale-[1.02] hover:shadow-indigo-500/25 ring-1 ring-white/10'
                        }
                                `}
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Processing...
                        </span>
                      ) : (
                        "Generate Video"
                      )}
                    </button>
                  </div>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 bg-red-500/10 border border-red-500/20 text-red-200 rounded-xl text-center"
                    >
                      {error}
                    </motion.div>
                  )}

                  <VideoPreview videoUrl={videoUrl} />
                </div>
              </motion.div>
            ) : activeTab === 'audio' ? (
              <motion.div
                key="audio"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <AudioMerger />
              </motion.div>
            ) : (
              <motion.div
                key="looper"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <AudioLooper />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
