import React, { useState, useEffect, useRef } from 'react';
import SetupModal from './components/SetupModal';
import Countdown3D from './components/Countdown3D';
import SettingsIcon from './components/SettingsIcon';

function App() {
  const [settings, setSettings] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('countdownSettings');
      if (saved) {
        setSettings(JSON.parse(saved));
        setIsModalOpen(false);
      }
    } catch (e) {
      console.warn("Failed to read settings", e);
    }
  }, []);

  useEffect(() => {
    if (settings && settings.bgMusic && audioRef.current) {
      let audioUrl = settings.bgMusic;
      if (!audioUrl.startsWith('data:')) {
        audioUrl = encodeURI(audioUrl);
      }
      
      if (audioRef.current.src !== audioUrl && !audioRef.current.src.endsWith(audioUrl)) {
        audioRef.current.src = audioUrl;
      }
      
      audioRef.current.volume = (settings.volume !== undefined ? settings.volume : 20) / 100;
      
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          console.warn("Autoplay blocked:", err);
          const playOnInteract = () => {
            audioRef.current?.play();
            document.removeEventListener('click', playOnInteract);
            document.removeEventListener('keydown', playOnInteract);
          };
          document.addEventListener('click', playOnInteract);
          document.addEventListener('keydown', playOnInteract);
        });
      }
    }
  }, [settings]);

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings);
    setIsModalOpen(false);
    try {
      localStorage.setItem('countdownSettings', JSON.stringify(newSettings));
    } catch (e) {
      console.warn("Failed to save settings", e);
    }
  };

  const bgStyle = settings?.bgImage 
    ? { backgroundImage: `url('${settings.bgImage.startsWith('data:') ? settings.bgImage : encodeURI(settings.bgImage)}')` }
    : {};

  return (
    <div className="app-container" style={bgStyle}>
      <div className="mesh-gradient"></div>
      
      <audio ref={audioRef} loop id="bg-audio" />

      {!isModalOpen && settings && (
        <div className="main-content">
          <div className="logo-container">
            {settings.logos && settings.logos.map((logo, index) => (
              <React.Fragment key={index}>
                <img src={logo.startsWith('data:') ? logo : encodeURI(logo)} alt="Logo" className="logo" />
                {index < settings.logos.length - 1 && <span className="stylish-x">×</span>}
              </React.Fragment>
            ))}
          </div>

          <div className="countdown-wrapper">
            <h1 className="title-text">{settings.title || "Class Starts In"}</h1>
            <div className="canvas-container">
              <Countdown3D targetDate={settings.targetDate} />
            </div>
            <p className="target-display">
              Scheduled for {new Date(settings.targetDate).toLocaleString(undefined, {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
              })}
            </p>
          </div>
        </div>
      )}

      {isModalOpen && (
        <SetupModal 
          initialSettings={settings} 
          onSave={handleSaveSettings} 
          onClose={settings ? () => setIsModalOpen(false) : undefined} 
        />
      )}

      <button className="settings-trigger" onClick={() => setIsModalOpen(true)}>
        <SettingsIcon size={24} color="white" />
      </button>
    </div>
  );
}

export default App;
