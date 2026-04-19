import React from 'react';
import './App.css';
import { Music2 } from 'lucide-react';
import imagemArvore from './arvore.png'; 
import imagemVelas from './velas.png'; 
import imagemNoite from './noite.png';

function App() {
  const list = [
    { 
      id: 1, 
      title: "Paz", 
      sub: "Acalme sua mente e encontre o equilíbrio necessário para o seu dia.", 
      icon: <img src={imagemArvore} alt="Árvore" className="icon-img zoom-arvore" />, 
      type: "blue"
    },
    { 
      id: 2, 
      title: "Playlist", 
      sub: "Uma seleção especial de frequências binaurais e sons da natureza.", 
      icon: <img src={imagemVelas} alt="Velas" className="icon-img zoom-velas" />, 
      type: "orange" 
    },
    { 
      id: 3, 
      title: "Boa Noite", 
      sub: "Prepare seu corpo e mente para um descanso profundo e restaurador.", 
      icon: <img src={imagemNoite} alt="Noite" className="icon-img zoom-noite" />, 
      type: "dark" 
    }
  ];

  return (
    <div className="app-container">
     <div className="header">

  <div className="top-bar">
    <div className="profile-icon">👤</div>
  </div>

  <div className="title-row">
    <span className="back-arrow">＜</span>
    <h2>Olá Julia</h2>
  </div>

  <div className="nav">
    <span className="active">Bom dia</span>
    <span>Calendário</span>
    <span>Novo</span>
  </div>

  <div className="search-bar">
    <Music2 size={18} color="white" strokeWidth={2.5} /> 
    <span className="search-text">Just Relax...</span>
    <span className="search-time">15:00 ▶</span>
</div>
      </div>

      <div className="content">
        {list.map((item) => (
          <div className="session" key={item.id}>
            <div className={`thumb ${item.type}`}>
              {item.icon}
            </div>
            
            <div className="card">
              <div className="text-box">
                <h3>{item.title}</h3>
                <p>{item.sub}</p>
              </div>
              <div className="play">▶</div>
            </div>
          </div>
        ))}
      </div>

      <div className="footer-arrow">∨</div>
    </div>
  );
}

export default App;