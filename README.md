# VibeCreator: MP3 & Video Tools

A full-stack MERN application for manipulating audio and creating video loops.

## Features

- **MP3 Looper**: Extend any audio track to a specific duration by seamless looping.
- **Audio Merger**: Combine multiple MP3 files into a single track.
- **Video Loop Creator**: Turn audio and a set of images into a looping video slideshow.

## Tech Stack

- **Frontend**: React, Vite, TailwindCSS, Framer Motion
- **Backend**: Node.js, Express, FFmpeg (fluent-ffmpeg), Multer

## Prerequisites

- Node.js (v18+)
- FFmpeg installed and added to system PATH

## Setup

1.  **Clone the repository**
    ```bash
    git clone <your-repo-url>
    cd mp4_create
    ```

2.  **Install Dependencies**
    ```bash
    # Install root/server dependencies
    npm install
    cd server && npm install

    # Install client dependencies
    cd ../client && npm install
    ```

3.  **Run Development Servers**
    Open two terminals:

    *Terminal 1 (Backend):*
    ```bash
    cd server
    npm run dev
    ```

    *Terminal 2 (Frontend):*
    ```bash
    cd client
    npm run dev
    ```

4.  **Access the App**
    Open `http://localhost:5173` in your browser.

## Author

Created by [Your Name]
