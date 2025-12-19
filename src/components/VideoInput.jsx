import React, { useState } from 'react';

const VideoInput = ({ onAdd }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) {
      onAdd(url);
      setUrl('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
      <input
        type="text"
        placeholder="Paste YouTube Link here..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{
          width: '50%',
          padding: '12px 20px',
          borderRadius: '30px',
          border: '1px solid #444',
          background: '#000',
          color: '#fff'
        }}
      />
      <button 
        type="submit"
        style={{
          padding: '12px 25px',
          borderRadius: '30px',
          background: '#ff0000',
          color: 'white',
          border: 'none',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        ADD TO WALL
      </button>
    </form>
  );
};

export default VideoInput;