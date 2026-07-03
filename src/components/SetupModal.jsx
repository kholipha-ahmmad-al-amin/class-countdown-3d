import React, { useState } from 'react';
import { X, Plus, Image as ImageIcon, Music, Type, Calendar } from 'lucide-react';

export default function SetupModal({ initialSettings, onSave, onClose }) {
  const defaultDate = () => {
    const now = new Date();
    now.setHours(now.getHours() + 1, 0, 0, 0);
    const tzOffset = now.getTimezoneOffset() * 60000;
    return new Date(now - tzOffset).toISOString().slice(0, 16);
  };

  const [title, setTitle] = useState(initialSettings?.title || "Class Starts In");
  const [datetime, setDatetime] = useState(initialSettings?.targetDate || defaultDate());
  const [bgImage, setBgImage] = useState(initialSettings?.bgImage || "Free Spoken English Course Educational Banner.png");
  const [bgMusic, setBgMusic] = useState(initialSettings?.bgMusic || "EquiSaaS BD Anthem.mp3");
  const [volume, setVolume] = useState(initialSettings?.volume || 20);
  const [logos, setLogos] = useState(initialSettings?.logos?.length > 0 ? initialSettings.logos : ["EquiSaaS profile Logo 2nd version.png", "GLC.png"]);

  const handleFile = (e, setter) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setter(event.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleLogoFile = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newLogos = [...logos];
        newLogos[index] = event.target.result;
        setLogos(newLogos);
      };
      reader.readAsDataURL(file);
    }
  };

  const addLogo = () => setLogos([...logos, ""]);
  const removeLogo = (index) => setLogos(logos.filter((_, i) => i !== index));

  const handleSave = () => {
    if (!datetime) return alert("Please select a date and time");
    onSave({ title, targetDate: datetime, bgImage, bgMusic, volume, logos: logos.filter(l => l.trim() !== "") });
  };

  return (
    <div className="modal-overlay">
      <div className="setup-card">
        {onClose && (
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        )}
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <img src="/logo.png" alt="Brand Logo" style={{ height: '60px', objectFit: 'contain' }} />
        </div>
        
        <h2>Countdown Setup</h2>
        
        <div className="form-group">
          <label><Type size={14} /> Title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Class Starts In" />
        </div>
        
        <div className="form-group">
          <label><Calendar size={14} /> Target Date & Time</label>
          <input type="datetime-local" value={datetime} onChange={e => setDatetime(e.target.value)} />
        </div>
        
        <div className="form-group">
          <label><ImageIcon size={14} /> Background Image</label>
          <div className="input-row">
            <input type="text" value={bgImage} onChange={e => setBgImage(e.target.value)} placeholder="image.png or http://..." />
            <label className="browse-btn">
              Browse
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={e => handleFile(e, setBgImage)} />
            </label>
          </div>
        </div>
        
        <div className="form-group">
          <label><Music size={14} /> Background Music</label>
          <div className="input-row">
            <input type="text" value={bgMusic} onChange={e => setBgMusic(e.target.value)} placeholder="music.mp3 or http://..." />
            <label className="browse-btn">
              Browse
              <input type="file" accept="audio/*" style={{ display: 'none' }} onChange={e => handleFile(e, setBgMusic)} />
            </label>
          </div>
          <div className="volume-row">
            <label>Volume</label>
            <input type="range" min="0" max="100" value={volume} onChange={e => setVolume(Number(e.target.value))} />
            <span>{volume}%</span>
          </div>
        </div>
        
        <div className="form-group">
          <label><ImageIcon size={14} /> Logos</label>
          {logos.map((logo, index) => (
            <div key={index} className="input-row" style={{ marginBottom: '10px' }}>
              <input type="text" value={logo} onChange={e => {
                const newLogos = [...logos];
                newLogos[index] = e.target.value;
                setLogos(newLogos);
              }} placeholder="logo.png or http://..." />
              
              <label className="browse-btn">
                Browse
                <input type="file" accept="image/*" style={{ display: 'none' }} onChange={e => handleLogoFile(e, index)} />
              </label>
              
              <button 
                className="remove-btn" 
                onClick={() => removeLogo(index)} 
                disabled={logos.length === 1}
              >
                <X size={18} />
              </button>
            </div>
          ))}
          <button className="add-btn" onClick={addLogo}>
            <Plus size={14} /> Add Another Logo
          </button>
        </div>
        
        <button className="btn-start" onClick={handleSave}>Start Countdown</button>
      </div>
    </div>
  );
}
