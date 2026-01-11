import React from 'react'
import './Footer.css'

function Footer() {
    return (
        <div className='footer'>
            <div style={{ display: 'flex', margin: '0 7.5% 0 7.5%', paddingTop: '52px' }}>
                <div style={{ marginRight: '60px' }}>
                    <img onClick={()=> window.location.href = "http://localhost:5173/"} className='footLogo' src="https://bellissimo.uz/images/uzLogoFooter.svg" alt="" />
                    <div>
                        <span style={{ fontSize: '12px', color: 'white' }}>RAQAMGA QO'NG'IROQ QILING - </span>
                        <span onClick={() => alert('Сайт https://bellissimo.uz собирается открыть это приложение.')} className='telNumber'>1174</span>
                    </div>
                </div>
                <div style={{ marginRight: '80px' }}>
                    <ul style={{ padding: '0', margin: '0' }}>
                        <li className='footInfo'>Biz haqimizda</li>
                        <li className='footInfo'>Ommaviy oferta</li>
                        <li className='footInfo'>Maxfiylik siyosati</li>
                        <li className='footInfo'>Halol sertifikati</li>
                        <li className='footInfo'>Restoranlar</li>
                    </ul>
                </div>
                <div>
                    <ul style={{ padding: '0', margin: '0' }}>
                        <li className='footInfo'>Bizning ish o'rinlarimiz</li>
                        <li className='footInfo'>Franshiza</li>
                        <li className='footInfo'>Allergenlar</li>
                    </ul>
                </div>
                <div style={{ height: '103px', width: '190px', margin:'0 80px 0 46px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <img style={{ width: '90px' }} src="https://bellissimo.uz/images/payme-footer.svg" alt="" />
                        <img style={{ height: '50px' }} src="https://bellissimo.uz/images/uzcard-footer.svg" alt="" />
                    </div>
                    <div style={{marginLeft:'70px', marginTop:'16px'}}>
                        <img style={{ height: '35px' }} src="https://bellissimo.uz/images/click-footer.svg" alt="" />
                    </div>
                </div>
                <div>
                    <div style={{ color: 'white', fontSize: '16px', marginBottom:'20px' }}>
                        Bizni kuzatib boring
                    </div>
                    <div>
                        <img onClick={() => window.location.href = "https://www.facebook.com/bellissimouz/?locale=ru_RU" } className='iconMessengerr' src="https://bellissimo.uz/images/footer-facebook.svg" alt="" />
                        <img onClick={() => window.location.href = "https://www.instagram.com/bellissimouz/" } className='iconMessenger' src="https://bellissimo.uz/images/instagram.svg" alt="" />
                        <img onClick={() => window.location.href = "https://t.me/bellissimo_bot" } className='iconMessenger' src="https://bellissimo.uz/images/telegram-icon.svg" alt="" />
                    </div>
                </div>
            </div>
            <span style={{ color: 'white', fontSize: '16px', display:'flex', justifyContent:'center', marginTop:'60px' }}>
                © 2016-2025 Bellissimo Pizza.
            </span>
        </div>
    )
}

export default Footer