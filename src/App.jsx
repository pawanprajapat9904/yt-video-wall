import React, { useState } from 'react';
import './App.css';

function App() {
  const [url, setUrl] = useState('');
  const [videoList, setVideoList] = useState([]);
  const [loading, setLoading] = useState(false);

  // Function to extract YouTube ID
  const extractVideoId = (url) => {
    const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?|shorts)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
    const match = url.match(regExp);
    return (match && match[1]) ? match[1] : null;
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    const id = extractVideoId(url);

    if (id) {
      setLoading(true);
      // Backend ki bajaye seedha 1000 items ki array bana rahe hain
      const thousands = Array(100).fill(id);
      setVideoList(thousands);
      setLoading(false);
    } else {
      alert("Please enter a valid YouTube link");
    }
  };

  return (
    <div className="app-container" style={{ background: '#000', minHeight: '100vh', color: '#fff', padding: '20px' }}>
      <div className="header" style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#ff0000' }}>ULTIMATE 100+ VIDEO WALL</h1>
        
        <form onSubmit={handleGenerate}>
          <input 
            type="text" 
            placeholder="Paste YouTube Link here..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            style={{ padding: '12px', width: '60%', borderRadius: '25px', border: '1px solid #444', background: '#111', color: '#fff' }}
          />
          <button 
            type="submit" 
            style={{ padding: '12px 25px', marginLeft: '10px', borderRadius: '25px', background: '#ff0000', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
          >
            GENERATE 100 COPIES
          </button>
        </form>

        <p style={{ color: '#888', marginTop: '10px' }}>
          Total Screens: {videoList.length}
        </p>
      </div>

      {/* Grid Container */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
        gap: '10px' 
      }}>
        {videoList.map((id, index) => (
          <div key={index} style={{ aspectRatio: '16/9', background: '#111', borderRadius: '8px', overflow: 'hidden' }}>
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&playlist=${id}&loop=1`}
              title={`Video ${index}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;