import { useState } from 'react'
import './Ichimliklar.css'

function Card({ image, title, info, price }) {
  return (
    <div className='cardic'>
      <div className='imgicBox'><img className='carddeImg' src={image} alt="" /></div>
      <div className='nameicBox'><span className='cardicName'>{title}</span></div>
      <span className='cardicInfo'>{info}</span>
      <div className='cardicPrice'>{price}</div>
    </div>
  );
}


const ichimliklar = [
  {
    id: 1,
    title: 'Coca-Cola 0.5 L',
    price: "12 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fb3c127ef-0a3b-45a9-a8ee-7a5610d2a05e.jpg&w=1920&q=75',
  },
  {
    id: 2,
    title: 'Coca-Cola 1 L',
    price: "16 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ff956bfaa-a2db-401a-8e9b-2edb2cc6a099.jpg&w=1920&q=75',
  },
  {
    id: 3,
    title: 'Coca-Cola 1.5 L',
    price: "22 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F83bf6e19-b204-4351-84ce-ab7376b40827.jpg&w=1920&q=75',
  },
  {
    id: 4,
    title: 'Fanta 0.5 L',
    price: "12 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F68becb55-af08-4690-b56c-4b148a81210f.jpg&w=1920&q=75',
  },
  {
    id: 5,
    title: 'Fanta 1 L',
    price: "16 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fe7bd94ce-ad87-4f2e-9076-e9586a355ec5.jpg&w=1920&q=75',
  },
  {
    id: 6,
    title: 'Fanta 1.5 L',
    price: "22 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fa3ae1e91-cfdb-4178-8053-9f2f193af066.jpg&w=1920&q=75',
  },
  {
    id: 7,
    title: 'Sprite 0.5 L',
    price: "12 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fd4cf1df6-32a9-45f6-a677-e88b77f7adce.jpg&w=1920&q=75',
  },
  {
    id: 8,
    title: 'Sprite 1 L',
    price: "16 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F19bc3e6f-eba0-4904-8bc2-477c380b7d80.jpg&w=1920&q=75',
  },
  {
    id: 9,
    title: 'Sprite 1.5 L',
    price: "22 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F6569e14a-4bf5-4382-96a7-ebe1013ea8b3.jpg&w=1920&q=75',
  },
  {
    id: 10,
    title: 'Fuse Tea Mango va moychechak 0,5 L.',
    price: "12 000 so'm",
    info: '',
    image: '',
  },
  {
    id: 11,
    title: 'Fuse Tea Shaftoli 0,5 L.',
    price: "12 000 so'm",
    info: '',
    image: '',
  },
  {
    id: 12,
    title: 'Quyiladigan Fanta',
    price: "11 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F7c62f119-0713-43f0-988e-2d162e035906.jpg&w=1920&q=75',
  },
  {
    id: 13,
    title: 'Quyiladigan Coca-Cola',
    price: "11 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fd0f7954b-2bc3-4e0d-b492-d8e9256d451a.jpg&w=1920&q=75',
  },
  {
    id: 14,
    title: 'Quyiladigan Sprite',
    price: "11 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F8caf0b7d-006e-47cf-ac71-63c0a91475ba.jpg&w=1920&q=75',
  },
  {
    id: 15,
    title: 'Qora choy',
    price: "6 000 so'm",
    info: 'Qaynoqqina, tetiklantiruvchi qora choy',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F91ef5f46-8461-4dc3-9039-47e5c08ba675.jpg&w=1920&q=75',
  },
  {
    id: 16,
    title: 'Ko\'k choy',
    price: "6 000 so'm",
    info: 'Qaynoqqina, soflik ulashuvchi ko\'k choy',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fd0d5ba4a-9bea-40d5-99e1-189bf1761089.jpg&w=1920&q=75',
  },
  {
    id: 17,
    title: 'Zanjabilli choy',
    price: "15 000 so'm",
    info: 'Limon va zanjabil ta\'mli choy',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F472b0467-935a-47fe-9887-bc2537879866.jpg&w=1920&q=75',
  },
  {
    id: 18,
    title: 'Malinali choy',
    price: "15 000 so'm",
    info: 'Muattar malina ta\'mli choy',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F235606e3-03ba-4beb-b250-75179183fe49.jpg&w=1920&q=75',
  },
  {
    id: 19,
    title: 'Amerikano',
    price: "14 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fb8674ebc-27b8-43c0-9e24-afcdb66daea2.jpg&w=1920&q=75',
  },
  {
    id: 20,
    title: 'Siropli amerikano',
    price: "17 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F3669a60c-d626-44b3-af45-2ae403aae69a.jpg&w=1920&q=75',
  },
  {
    id: 21,
    title: '"Latte" qahvasi',
    price: "16 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ff358a55b-d1b1-4378-9253-6afdccadf482.jpg&w=1920&q=75',
  },
  {
    id: 22,
    title: 'Siropli latte',
    price: "19 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F2a992f0c-2ee5-4f8d-89fc-ca052d26db9c.jpg&w=1920&q=75',
  },
  {
    id: 23,
    title: 'Kapuchino',
    price: "16 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F59cabb59-c25b-4082-a865-c5a9e90510bb.jpg&w=1920&q=75',
  },
  {
    id: 24,
    title: 'Siropli kapuchino',
    price: "19 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F90ebb617-83b3-4275-9785-015a35207dba.jpg&w=1920&q=75',
  },
  {
    id: 25,
    title: 'Apelsinli sharbat',
    price: "22 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F0eb85e3d-0488-42d0-a102-63febf94d8fc.jpg&w=1920&q=75',
  },
  {
    id: 26,
    title: 'Multimevali sharbat',
    price: "22 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F41d9f060-2dc0-49ac-a79c-12ccee820ff9.jpg&w=1920&q=75',
  },
  {
    id: 27,
    title: 'Olmali sharbat',
    price: "22 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F9377493d-0585-4152-a4b4-fb67f5779208.jpg&w=1920&q=75',
  },
  {
    id: 28,
    title: 'Multimeva sharbati (330 ml)',
    price: "12 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F1049ffdc-3487-421b-8605-306cdf819650.jpg&w=1920&q=75',
  },
  {
    id: 29,
    title: 'Olmali sharbat (330 ml)',
    price: "12 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F023d3607-bde6-407c-8e2a-4c3e8c4fc705.jpg&w=1920&q=75',
  },
  {
    id: 30,
    title: 'Multimeva sharbati (200 ml)',
    price: "6 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fa7901e9e-9ae4-42e6-b8c7-575b02defb14.jpg&w=1920&q=75',
  },
  {
    id: 31,
    title: 'Olmali sharbat (200 ml)',
    price: "6 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fb4dd40ad-ac20-4b60-84a4-85181c5c11d2.jpg&w=1920&q=75',
  },
  {
    id: 32,
    title: 'Ays ti',
    price: "17 000 so'm",
    info: 'Rezavorlar va karkadeli choy mazasi bilan',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fa3bc9eed-4749-46e1-9645-03f51ff478ad.jpg&w=1920&q=75',
  },
  {
    id: 33,
    title: 'Moxito',
    price: "17 000 so'm",
    info: 'Limon va yalpiz ta\'mli klassik limonad',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F2e6957dd-7e64-4538-99c3-1139e1b3d0b7.jpg&w=1920&q=75',
  },
  {
    id: 34,
    title: 'Tarxun',
    price: "17 000 so'm",
    info: 'Bolalikdagidek tarxun xushbo\'yli limonad',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F69d0a179-cf8e-436c-b932-1e6fee9e8c7a.jpg&w=1920&q=75',
  },
  {
    id: 35,
    title: 'Mango-marakuyya',
    price: "17 000 so'm",
    info: 'Tropik ta\'mga ega salqin ichimlik',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fd4eb7152-2d95-4734-8e22-1ebc0fc9cca4.jpg&w=1920&q=75',
  },
  {
    id: 36,
    title: 'Suv 0,5 l (gazlanmagan)',
    price: "5 000 so'm",
    info: '',
    image: '',
  },
];

function Ichimliklar() {
  return (
    <div>
      <div className='nameicKategory'>Ichimliklar</div>
      <div className='cardsic'>
      {ichimliklar.map((item) => (
        <Card
          key={item.id}
          image={item.image}
          title={item.title}
          info ={item.info}
          price={item.price}
        />
      ))}
    </div>
    </div>
  );
}

export default Ichimliklar;