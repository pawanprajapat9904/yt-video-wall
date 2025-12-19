import React, { useState, useEffect, useRef } from 'react';

const VideoCard = ({ video, onDelete }) => {
  const [isIntersecting, setIntersecting] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIntersecting(entry.isIntersecting);
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref}
      style={{
        position: 'relative',
        aspectRatio: '16/9',
        background: '#111',
        borderRadius: '8px',
        overflow: 'hidden'
      }}
    >
      <button 
        onClick={() => onDelete(video._id)}
        style={{
          position: 'absolute',
          top: '5px',
          right: '5px',
          zIndex: 5,
          background: 'rgba(0,0,0,0.6)',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          padding: '5px 10px',
          borderRadius: '4px'
        }}
      >
        Remove
      </button>
      
      {isIntersecting ? (
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&mute=1&loop=1&playlist=${video.videoId}`}
          title="YouTube Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      ) : (
        <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#444' }}>
          Loading Player...
        </div>
      )}
    </div>
  );
};

export default VideoCard;