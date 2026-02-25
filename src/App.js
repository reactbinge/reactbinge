import React, { useState } from 'react';
import './App.css'; // Optional

function App() {
  // === Today's Fresh Reactions ===
  const todaysRecommendations = [
    {
      title: "The Shawshank Redemption (1994) REACTION | Steven's First Time Watching",
      videoId: "VNRlR5NUodE", // Extracted from link
      thumbnail: "https://i.ytimg.com/vi/VNRlR5NUodE/mqdefault.jpg",
      channel: "Nikki & Steven React",
      published: "2025-12-11T15:27:58Z",
      description: "Emotional first-time watch — they were not ready!"
    },
    {
      title: "Oppenheimer - MOVIE REACTION!!",
      videoId: "ocOTXIZbz64",
      thumbnail: "https://i.ytimg.com/vi/ocOTXIZbz64/mqdefault.jpg",
      channel: "Blind Wave",
      published: "2024-01-05T13:40:02Z",
      description: "The bomb scene had everyone speechless"
    },
    {
      title: "Clue (1985) - MOVIE REACTION!!",
      videoId: "ezFb4GNcQL8",
      thumbnail: "https://i.ytimg.com/vi/ezFb4GNcQL8/mqdefault.jpg",
      channel: "Blind Wave",
      published: "2026-02-20T11:30:17Z",
      description: "Hilarious murder mystery energy — loved the twists!"
    },
    {
      title: "DEADPOOL & WOLVERINE (2024) | FIRST TIME WATCHING | MOVIE REACTION",
      videoId: "v_Ku2zjjvDk",
      thumbnail: "https://i.ytimg.com/vi/v_Ku2zjjvDk/mqdefault.jpg",
      channel: "Popcorn In Bed",
      published: "2024-10-09T00:30:07Z",
      description: "Non-stop laughs and cameos — pure fun!"
    },
  ];

  // === State ===
  const [selectedVideo, setSelectedVideo] = useState(null); // For modal
  const [query, setQuery] = useState('');
  const [reactions, setReactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSearch, setShowSearch] = useState(false);

  const YOUTUBE_API_KEY = 'AIzaSyDpNHiciUbeMLVwtmv2OocCaCTX03y0';

  const fetchReactions = async (searchQuery) => {
  if (!searchQuery.trim()) {
    setError('Please enter a search term');
    return;
  }

  setLoading(true);
  setError(null);
  setReactions([]);

try {
  // Call YOUR proxy instead of Google
  const proxyUrl = `/api/youtube-search?q=${encodeURIComponent(searchQuery)}`;

  console.log('Calling proxy with:', proxyUrl); // Helpful for debugging

  const response = await fetch(proxyUrl);

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    console.error('Proxy responded with error:', response.status, errData);
    throw new Error(`Proxy error: ${response.status} - ${errData.error || 'Unknown'}`);
  }

  const data = await response.json();

  if (data.items && data.items.length > 0) {
    const formatted = data.items.map(item => ({
      title: item.snippet.title.replace(/&#39;/g, "'").replace(/&quot;/g, '"'),
      videoId: item.id.videoId,
      thumbnail: item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url,
      published: item.snippet.publishedAt,
      channel: item.snippet.channelTitle,
      platform: 'YouTube'
    }));
    setReactions(formatted);
  } else {
    setReactions([]);
  }
} catch (err) {
  console.error('Search fetch error:', err);
  setError('Failed to load reactions. Check console (F12) for details.');
} finally {
  setLoading(false);
}
};
  const handleSearch = (e) => {
    e.preventDefault();
    fetchReactions(query);
  };

  const isNew = (publishedDate) => {
    if (!publishedDate) return false;
    const pub = new Date(publishedDate);
    const now = new Date();
    const diffHours = (now - pub) / (1000 * 60 * 60);
    return diffHours <= 24;
  };

  const openVideo = (videoId) => {
    setSelectedVideo(videoId);
  };

  const closeVideo = () => {
    setSelectedVideo(null);
  };

  return (
    <div style={{ 
      maxWidth: '1400px', 
      margin: '0 auto', 
      padding: '80px 2rem 2rem 80px',
      fontFamily: 'Arial, sans-serif', 
      backgroundImage: 'url(/background.jpg)', // Your background file
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      color: '#fff',
      minHeight: '100vh',
      position: 'relative'
    }}>
      {/* Dark overlay */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0, 0, 0, 0.65)',
        zIndex: 1
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        {/* Logo */}
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          overflow: 'hidden',
          border: '4px solid #ff3366',
          boxShadow: '0 0 20px rgba(255,51,102,0.7), 0 0 40px rgba(255,51,102,0.4)',
          background: '#111'
        }}>
          <img
            src="/logo01.jpg"
            alt="React Binge Logo"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => { e.target.src = 'https://via.placeholder.com/80?text=Logo'; }}
          />
        </div>

        {/* Header */}
        <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ 
            color: 'transparent',
            background: 'linear-gradient(90deg, #ff3366, #cc33ff, #ff66cc)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            fontSize: '3.5rem',
            fontWeight: 'bold',
            margin: '0',
            textShadow: '0 0 20px rgba(255,51,102,0.8)',
            letterSpacing: '2px'
          }}>
            React Binge
          </h1>
          <p style={{ color: '#ddd', fontSize: '1.2rem', marginTop: '0.5rem' }}>
            Binge on fresh movie & TV show reactions
          </p>
        </header>

        {/* Today's Fresh Reactions */}
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ 
            textAlign: 'center', 
            color: '#ff3366', 
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}>
            Today's Fresh Reactions 🔥
          </h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: '1.5rem' 
          }}>
            {todaysRecommendations.map((vid, index) => (
              <div
                key={index}
                onClick={() => openVideo(vid.videoId)}
                style={{
                  cursor: 'pointer',
                  background: '#1e1e1e',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 8px rgba(0,0,0,0.5)',
                  position: 'relative',
                  transition: 'transform 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <img
                  src={vid.thumbnail}
                  alt={vid.title}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/320x180?text=Thumb+Not+Found'; }}
                />
                {isNew(vid.published) && (
                  <span style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    background: '#ff3366',
                    color: 'white',
                    padding: '4px 10px',
                    borderRadius: '12px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                  }}>
                    New!
                  </span>
                )}
                <div style={{ padding: '1rem' }}>
                  <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>
                    {vid.title}
                  </h3>
                  <p style={{ margin: '0 0 0.3rem', color: '#aaa', fontSize: '0.9rem' }}>
                    {vid.channel}
                  </p>
                  <p style={{ margin: '0 0 0.5rem', color: '#888', fontSize: '0.85rem' }}>
                    {new Date(vid.published).toLocaleDateString()}
                  </p>
                  <p style={{ margin: '0', fontSize: '0.9rem', color: '#ccc' }}>
                    {vid.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Search Section */}
        <section style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <button
            onClick={() => setShowSearch(!showSearch)}
            style={{
              padding: '10px 24px',
              fontSize: '1rem',
              background: '#333',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              marginBottom: '1rem'
            }}
          >
            {showSearch ? 'Hide Search' : 'Search for Specific Movies'}
          </button>

          {showSearch && (
            <form onSubmit={handleSearch} style={{ marginTop: '1rem' }}>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for a movie or TV show"
                style={{
                  padding: '12px 16px',
                  width: '60%',
                  maxWidth: '500px',
                  fontSize: '1.1rem',
                  borderRadius: '8px 0 0 8px',
                  border: '1px solid #444',
                  background: '#222',
                  color: '#fff'
                }}
              />
              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: '12px 24px',
                  fontSize: '1.1rem',
                  borderRadius: '0 8px 8px 0',
                  border: '1px solid #444',
                  background: loading ? '#666' : '#ff3366',
                  color: 'white',
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
              >
                {loading ? 'Searching...' : 'Search Reactions'}
              </button>
            </form>
          )}

          {showSearch && error && <div style={{ color: 'red', margin: '1rem' }}>{error}</div>}

          {showSearch && loading && <div style={{ color: '#aaa', margin: '1rem' }}>Loading...</div>}

          {showSearch && (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
              gap: '1.5rem',
              marginTop: '2rem'
            }}>
              {reactions.map((reaction, index) => (
                <div
                  key={index}
                  onClick={() => openVideo(reaction.videoId)}
                  style={{
                    cursor: 'pointer',
                    background: '#1e1e1e',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.5)',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <img
                    src={reaction.thumbnail}
                    alt={reaction.title}
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  />
                  <div style={{ padding: '1rem' }}>
                    <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>{reaction.title}</h3>
                    <p style={{ margin: '0 0 0.3rem', color: '#aaa', fontSize: '0.9rem' }}>{reaction.channel}</p>
                    <p style={{ margin: '0', color: '#888', fontSize: '0.85rem' }}>
                      {new Date(reaction.published).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* === Video Modal (plays inline) === */}
      {selectedVideo && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.9)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
          onClick={closeVideo}
        >
          <div style={{
            position: 'relative',
            width: '90%',
            maxWidth: '960px',
            aspectRatio: '16/9',
            background: '#000',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 0 30px rgba(255,51,102,0.5)'
          }}
            onClick={e => e.stopPropagation()} // Prevent closing when clicking inside
          >
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <button
              onClick={closeVideo}
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'rgba(0,0,0,0.7)',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                fontSize: '1.5rem',
                cursor: 'pointer'
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;