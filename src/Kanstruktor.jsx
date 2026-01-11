import { useState } from 'react'
import './Kanstruktor.css'

function Card({ image, title, info }) {
  return (
    <div className='cardka'>
      <div className='imgkaBox'><img className='cardkaImg' src={image} alt="" /></div>
      <span className='cardkaName'>{title}</span>
      <div className='infokaBox'><span className='cardkaInfo'>{info}</span></div>
    </div>
  );
}


const kanstruktor = [
  {
    id: 1,
    title: 'Konstruktor',
    info: 'Eng kreativlar uchun: siz tarkib, xamir va chetki buramalarni tanlaysiz, biz esa uni eng a\'lo ko\'rinishga keltiramiz!',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F3d8d6a24-5595-4116-a19a-997ad6b27a60.jpg&w=1920&q=100',
  },
];

function Kanstruktor() {
  return (
    <div className='cardsde'>
      {kanstruktor.map((item) => (
        <Card
          key={item.id}
          image={item.image}
          title={item.title}
          info ={item.info}
          price={item.price}
        />
      ))}
    </div>
  );
}

export default Kanstruktor;