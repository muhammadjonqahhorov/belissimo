import React from 'react'
import './Topheader.css'
import { useState } from 'react'

function Topheader() {

    const [apen, setApen] = useState(false);

    return (
        <div>
            <div style={{ margin: '18px 7.5% 4px 7.5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '20px' }}>
                <div style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
                    <div onClick={() => alert('Сайт https://bellissimo.uz собирается открыть это приложение.')} className='tel'>
                        <img style={{ height: '24px' }} src="https://bellissimo.uz/images/phone.svg" alt="icon" />
                        <span className='nomer'>1174</span>
                    </div>
                    <div className='boxinfobtn'>
                        <span className='infobtn'>Biz haqimizda</span>
                        <span className='infobtn'>Bo'sh ish o'rinlari</span>
                    </div>
                </div>
                <div >
                    <div onClick={() => setApen(true)} className='btnLanguage'>
                        <img style={{ height: '25px' }} src="https://bellissimo.uz/images/uzFlag.svg" alt="icon-flag" />
                        <span style={{ fontSize: '18px' }}>Uz</span>
                        <img style={{ height: '11px' }} src="https://bellissimo.uz/images/arrow.svg" alt="icon" />
                    </div>
                {apen && (
                    <div onClick={() => setApen(false)} className='rusflagbox'>
                        <img style={{ height: '25px' }} src="https://bellissimo.uz/images/ruFlag.svg" alt="" />
                        <div style={{ fontSize: '18px' }}>Ru</div>
                    </div>
                )}
                </div>
            </div>
            <div style={{ height: '1px', margin: '18px 6% 0 6%', backgroundColor: '#f0f0f0a8' }}></div>
        </div>

    )
}

export default Topheader