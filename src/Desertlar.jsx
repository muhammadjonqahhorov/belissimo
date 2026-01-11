import { useState } from 'react'
import './Desertlar.css'

function Card({ image, title, info, price }) {
  return (
    <div className='cardde'>
      <div className='imgBox'><img className='carddeImg' src={image} alt="" /></div>
      <span className='carddeName'>{title}</span>
      <div className='infoBox'>
        <span className='carddeInfo'>{info}</span>
      </div>
      <div className='carddePrice'>{price}</div>
    </div>
  );
}


const desertlar = [
  {
    id: 1,
    title: 'Sinnamonchalar 4 ta 👶',
    price: "12 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F8e827ad6-07c1-4666-9710-2e88e769a5c6.jpg&w=1920&q=75',
  },
  {
    id: 2,
    title: 'Sinnamonchalar 8 ta 👶',
    price: "15 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F3a9e1b1a-9327-4c6c-959f-a2981565baaa.jpg&w=1920&q=75',
  },
  {
    id: 3,
    title: 'Sinnamonchalar 16 ta 👶',
    price: "28 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F02708d12-129a-42d3-b69e-287f19e14751.jpg&w=1920&q=75',
  },
  {
    id: 4,
    title: 'Shokoladli sinnamonchalar 4 ta',
    price: "15 000 so'm",
    info: 'Afsonaviy sinnamonchalar endi yangi shokoladli sous bilan.',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fbbd16a6f-11d9-4fa6-998a-ace862d3ed87.jpg&w=1920&q=75',
  },
  {
    id: 5,
    title: 'Shokoladli sinnamonchalar 8 ta',
    price: "20 000 so'm",
    info: 'Afsonaviy sinnamonchalar endi yangi shokoladli sous bilan.',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F295dbcc9-b347-4dc8-ad58-fd0d551ae25d.jpg&w=1920&q=75',
  },
  {
    id: 6,
    title: 'Shokoladli sinnamonchalar 16 ta',
    price: "38 000 so'm",
    info: 'Afsonaviy sinnamonchalar endi yangi shokoladli sous bilan.',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fed6e6ea5-d8df-4f49-98cf-fccff4c7f87f.jpg&w=1920&q=75',
  },
  {
    id: 7,
    title: 'Shokoladli fondan',
    price: "22 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fb643ceb5-6a4e-4101-a3dc-91c5327c588a.jpg&w=1920&q=75',
  },
  {
    id: 8,
    title: 'Shokoladli chizkeyk',
    price: "24 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F0f273e76-ee34-42e5-b565-500186dc2f5b.jpg&w=1920&q=75',
  },
  {
    id: 9,
    title: 'Klassik chizkeyk',
    price: "24 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F697b7e86-f11a-4090-89f1-45cadba7f1e0.jpg&w=1920&q=75',
  },
  {
    id: 10,
    title: 'Rezavorli donat',
    price: "18 000 so'm",
    info: 'O\'rmon mevalaridan to\'ldirmali, mevali sirt bilan qoplangan donat.',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F537f8bae-5692-4d7b-89d8-4981a3601ca1.jpg&w=1920&q=75',
  },
  {
    id: 11,
    title: 'Findiqli donat',
    price: "12 000 so'm",
    info: 'Yong\'oqli to\'ldirmali va findiq, yeryong\'oq sepilgan shokolad sirtli donat.',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F70630c04-44c1-4919-8fb6-4e2dfc99c8a0.jpg&w=1920&q=75',
  },
];

function Desertlar() {
  return (
    <div>
      <div className='namedeKategory'>Desertlar</div>
      <div className='cardsde'>
        {desertlar.map((item) => (
          <Card
            key={item.id}
            image={item.image}
            title={item.title}
            info={item.info}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
}

export default Desertlar;