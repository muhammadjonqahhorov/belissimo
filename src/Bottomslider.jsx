import React from 'react';
import './Bottomslider.css';
import { useState } from 'react';

function bottomslider() {

    const [active, setActive] = useState(1);
    // const [qopen, setQopen] = useState(false)

  return (
    <div style={{display:'flex', margin:'14px 7.5% 0 7.5%', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{display:'flex', height:'50px', width:'458px', backgroundColor:'#f0f0f0ff', alignItems:'center', borderRadius:'25px' }}>
            <div className={active === 1 ? "box btn1 active" : "box btn1"} onClick={() => setActive(1)}>
                Yetkazib Berish
            </div>
            <div className={active === 2 ? "box btn2 active" : "box btn2"} onClick={() => setActive(2)}>
                Olib Ketish
            </div>
        </div>
        <div className='location'>
            <div style={{fontSize:'14px', fontWeight:'600', color:'#ffc600', display:'flex', alignItems:'center'}}>{active === 2 ? "Filialni tanlang" : "Yetkazib berish manzilini tanlang"}</div>
            <img style={{height:'12px'}} src="https://bellissimo.uz/images/edit-yellow-icon.svg" alt="icon" />
        </div>
    </div>
  )
}

export default bottomslider;