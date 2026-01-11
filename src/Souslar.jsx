import { useState } from 'react'
import './Souslar.css'

function Card({ image, title, price }) {
  return (
    <div className='card'>
      <img className='cardImg' src={image} alt="" />
      <span className='cardName'>{title}</span>
      <div className='cardPrice'>
        {price}
      </div>
    </div>
  );
}


const souslar = [
  {
    id: 1,
    title: 'Maxsus sous',
    price: "5 000 so'm",
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fb33f0b64-fa93-4f15-8c94-21ceb4ce722b.jpg&w=1920&q=75',
  },
  {
    id: 2,
    title: 'Chili sous',
    price: "5 000 so'm",
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fc2a176cd-4434-4afd-a4d4-9ea83ce5dd03.jpg&w=1920&q=75',
  },
  {
    id: 3,
    title: 'Pishloqli sous',
    price: "5 000 so'm",
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F1c50817b-2ed5-41a4-8192-12aa169a734b.jpg&w=1920&q=75',
  },
  {
    id: 4,
    title: 'Barbekyu sous',
    price: "5 000 so'm",
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ffa3e85c6-813f-41d2-902e-56d9225e6608.jpg&w=1920&q=75',
  },
  {
    id: 5,
    title: 'Ketchup sous',
    price: "5 000 so'm",
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F306a44d7-ca18-4f68-a7c0-e15f9773226a.jpg&w=1920&q=75',
  },
  {
    id: 6,
    title: 'Sarimsoq sous',
    price: "5 000 so'm",
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fd51efc77-2eab-46de-ab72-e8f635a71d8c.jpg&w=1920&q=75',
  },
];

function Souslar() {
  return (
    <div>
      <div className='namesoKategory'>Souslar</div>
      <div className='cards'>
        {souslar.map((item) => (
          <Card
            key={item.id}
            image={item.image}
            title={item.title}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
}

export default Souslar;
