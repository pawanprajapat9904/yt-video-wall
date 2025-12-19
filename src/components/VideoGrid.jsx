import React from 'react';
import VideoCard from './VideoCard';

const VideoGrid = ({ videos, onDelete }) => {
  return (
    <div className="video-grid">
      {videos.map((video) => (
        <VideoCard key={video._id} video={video} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default VideoGrid;