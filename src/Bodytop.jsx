import React from 'react'
import './Bodytop.css'

function Bodytop() {
  const scrollDown1 = () => {
    window.scrollTo({
      top:620,
      behavior:"smooth",
    });
  };
  const scrollDown2 = () => {
    window.scrollTo({
      top:2480,
      behavior:"smooth",
    });
  };
  const scrollDown3 = () => {
    window.scrollTo({
      top:5680,
      behavior:"smooth",
    });
  };
  const scrollDown4 = () => {
    window.scrollTo({
      top:7710,
      behavior:"smooth",
    });
  };
  const scrollDown5 = () => {
    window.scrollTo({
      top:11184,
      behavior:"smooth",
    });
  };
  const scrollDown6 = () => {
    window.scrollTo({
      top:11590,
      behavior:"smooth",
    });
  };
  const scrollDown7 = () => {
    window.scrollTo({
      top:12800,
      behavior:"smooth",
    });
  };
  
  return (
    <div className='category'>
      <ul style={{ display: 'flex', listStyle: 'none', padding: '0', alignItems: 'center', gap: '10px' }}>
        <li onClick={scrollDown1} className='li'>Kombo</li>
        <li onClick={scrollDown2} className='li'>Pitsa</li>
        <li onClick={scrollDown3} className='li'>Gazaklar</li>
        <li onClick={scrollDown4} className='li'>Ichimliklar</li>
        <li onClick={scrollDown5} className='li'>Salatlar</li>
        <li onClick={scrollDown6} className='li'>Desertlar</li>
        <li onClick={scrollDown7} className='li'>Souslar</li>
      </ul>
      <button className='basketBtn'>
        <div>
          Savatcha
        </div>
        <div style={{backgroundColor:'white', height:'21px', width:'1px'}}></div>
        <div>
          0
        </div>
      </button>
    </div>
  )
}

export default Bodytop