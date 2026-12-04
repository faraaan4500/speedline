import React from 'react';
import './Video.css';

const Video = () => {
    return (
        <div className="youtube-container">
            <iframe
                src="https://www.youtube.com/embed/zQliNsaUpIo?start=2"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
            ></iframe>
        </div>
    );
};

export default Video;