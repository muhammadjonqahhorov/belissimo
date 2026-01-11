import { useState } from 'react'
import './Salatlar.css'

function Card({ image, title, price }) {
    return (
        <div className='cardsa'>
            <img className='cardsaImg' src={image} alt="" />
            <span className='cardsaName'>{title}</span>
            <div className='cardsaPrice'>
                {price}
            </div>
        </div>
    );
}


const salatlar = [
    {
        id: 1,
        title: '"Grecheskiy" salati',
        price: "29 000 so'm",
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fc9683d57-8d30-44fa-ad1e-2e1b53091fb0.jpg&w=1920&q=75',
    },
    {
        id: 2,
        title: '“Sezar” salati',
        price: "29 000 so'm",
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ffc1cd67e-1b88-4c03-86ed-11f43a784fbe.jpg&w=1920&q=75',
    },
];

function Salatlar() {
    return (
        <div>
            <div className='namesaKategory'>Salatlar</div>
            <div className='cardssa'>
                {salatlar.map((item) => (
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

export default Salatlar;