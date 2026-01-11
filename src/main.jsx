import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Topheader from './Topheader.jsx'
import Header from './Header.jsx'
import Karusel from './Karusel.jsx'
import Bottomslider from './Bottomslider.jsx'
import Bodytop from './Bodytop.jsx'
import Kombo from './Kombo.jsx'
import Pitsa from './Pitsa.jsx'
import Kanstruktor from './Kanstruktor.jsx'
import Gazaklar from './Gazaklar.jsx'
import Ichimliklar from './Ichimliklar.jsx'
import Salatlar from './Salatlar.jsx'
import Desertlar from './Desertlar.jsx'
import Souslar from './Souslar.jsx'
import Reklama from './Reklama.jsx'
import Footer from './Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Topheader />
    <Header />
    <Karusel />
    <Bottomslider />
    <Bodytop />
    <Kombo />
    <Pitsa />
    <Kanstruktor />
    <Gazaklar />
    <Ichimliklar />
    <Salatlar />
    <Desertlar />
    <Souslar />
    <Reklama />
    <Footer />
  </StrictMode>,
)
