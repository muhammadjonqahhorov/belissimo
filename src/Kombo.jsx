import { useState } from 'react'
import './Kombo.css'

function Card({ image, title, info, priceorg, price, foiz, line }) {
    return (
        <div className='cardko'>
            <div className='imgkoBox'><img className='cardkoImg' src={image} alt="" /></div>
            <span className='cardkoName'>{title}</span>
            <div className='infokoBox'><span className='cardkoInfo'>{info}</span></div>
            <div className='obshiNarxBox'>
                <div className='eskiBox'>
                    <div className='eskiNarx'>{price}</div>
                    <div className='redLine'>{line}</div>
                </div>
                <div>{foiz}</div>
            </div>
            <div className='cardkoPrice'>{priceorg}</div>
        </div>
    );
}


const kombo = [
    {
        id: 1,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ff8990000-6beb-ac1f-17e2-08dc5469e755.jpg&w=1920&q=75',
        title: '10 yil! Do\'stlar 1',
        info: '2 ta bellisster, 5 ta tovuqli stripslar va ikkita quyma ichimlik',
        price: "105 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>25%</div>,
        priceorg: "79 000 so'm",
    },
    {
        id: 2,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ff8990000-6beb-ac1f-fbb6-08dc575e239c.jpg&w=1920&q=75',
        title: 'Barakali 2',
        info: 'Pitsa (35 cm), 8 ta tovuqli stripslar, 8 ta sinnamonchalar va Coca-Cola (1 L). 3-5 kishi ham maza qiladi, ham to\'yadi',
        price: "149 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>13%</div>,
        priceorg: "129 000 so'm",
    },
    {
        id: 3,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ff8990000-6beb-ac1f-e90a-08dc575fd1e7.jpg&w=1920&q=75',
        title: '5 ta 30 cm pitsa',
        info: '5 ta pitsa (30 cm) - 10-15 kishi bir davraga jam bo\'lganda, ayni muddao',
        price: "363 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>27%</div>,
        priceorg: "265 000 so'm",
    },
    {
        id: 4,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ff8990000-6beb-ac1f-ad8c-08dc575cbda9.jpg&w=1920&q=75',
        title: '10 yil! Do\'stlar 2',
        info: 'Pitsa (25 cm), 8 ta sinnamonchalar, 5 ta tovuqli strips va 2 ta Coca-Cola (quyma). Ikki kishiga ayni muddao!',
        price: "105 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>15%</div>,
        priceorg: "89 000 so'm",
    },
    {
        id: 5,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ff8990000-6beb-ac1f-8d0a-08dda8a5a476.jpg&w=1920&q=75',
        title: 'Nonushtasty kombosi',
        info: 'O\'zingiz tanlaysiz: qahva yoki choy, pishloqli bellisster yoki shirin sinnamonchalar (4 ta)',
        price: "41 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>41%</div>,
        priceorg: "24 000 so'm",
    },
    {
        id: 6,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ff8990000-6beb-ac1f-4056-08dc575e681f.jpg&w=1920&q=75',
        title: 'Qorbobo kombosi',
        info: 'O\'zingiz tanlaydigan 4 ta pitsa (30 cm) va 2 ta Coca-Cola (1.5 L). 8-12 kishini to\'ydiradi',
        price: "331 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>23%</div>,
        priceorg: "255 000 so'm",
    },
    {
        id: 7,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ff8990000-6beb-ac1f-3146-08dd1dbaa0d0.jpg&w=1920&q=75',
        title: 'Tovuqcha kombo',
        info: 'Chitir-chitir tovuqcha: 3 ta tovuqli strips, popperslar va 3 ta tovuq qanotchalaridan iborat bazm',
        price: "66 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>32%</div>,
        priceorg: "45 000 so'm",
    },
    {
        id: 8,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ff8990000-6beb-ac1f-1e2d-08dda8a6abc4.jpg&w=1920&q=75',
        title: 'Chiabatta kombosi',
        info: 'O\'zingiz tanlaysiz: uch xil chiabatta, yemakka tovuqli stripslar (3 ta) yoki kartoshka fri, qo\'shimchasiga ichimlik (quyma gazli ichimlik, qahva, choy)',
        price: "57 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>23%</div>,
        priceorg: "44 000 so'm",
    },
    {
        id: 9,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ff8990000-6beb-ac1f-1b4b-08dc575d771a.jpg&w=1920&q=75',
        title: 'Yangi yil kombosi 2',
        info: '2 ta pitsa (30 cm), 8 ta sinnamonchalar va Coca-Cola (1 L)',
        price: "173 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>20%</div>,
        priceorg: "139 000 so'm",
    },
    {
        id: 10,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F03650000-6bec-ac1f-05ef-08db9f189c3d.jpg&w=1920&q=75',
        title: 'Donarli juftlik',
        info: 'Ixtiyoringizdagi ikkita donar pitsa (25 cm): donar, tovuqli donar yoki cheddar donar',
        price: "138 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>17%</div>,
        priceorg: "115 000 so'm",
    },
    {
        id: 11,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ff8990000-6beb-ac1f-0805-08dc575f4fbe.jpg&w=1920&q=75',
        title: '10 ta pitsa 30 cm',
        info: '10 ta pitsa (30 cm) - mana buni haqiqiy bayram desa bo\'ladi! 15-25 kishini to\'ydiradi',
        price: "726 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>22%</div>,
        priceorg: "565 000 so'm",
    },
    {
        id: 12,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F03bf0000-6bec-ac1f-e41a-08ddf5d89068.jpg&w=1920&q=75',
        title: 'PUBG mobile combo',
        info: 'Pepperoni pitsasi (20 cm), chitir-chitir kartoshka fri va 3 ta ishtahaochar stripslar. 1-2 kishi uchun ayni muddao!',
        price: "89 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>27%</div>,
        priceorg: "65 000 so'm",
    },
    {
        id: 13,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F03bf0000-6bec-ac1f-b56e-08de203d41e8.jpg&w=1920&q=75',
        title: 'Uchta pitsa 80 dan',
        info: 'Istalgan uchta pitsa (20 cm) 80 000 so\'mdan boshlab unumli narxda.',
        price: "107 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>25%</div>,
        priceorg: "80 000 so'm",
    },
    {
        id: 14,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F03bf0000-6bec-ac1f-8938-08dd9ece412c.jpg&w=1920&q=75',
        title: 'Kombo 2+1',
        info: 'O\'z uchligingizni to\'plang va faqat ikkitasi uchun to\'lang! O\'z mukammal kombongizni yarating: istalgan uchta pitsani (25 cm) tanlang va faqat ikkitasi uchun to\'lang. Kombo narxi 119 000 so\'mdan boshlanadi',
        priceorg: <div style={{marginTop:'28px'}}>0 so'm</div>,
    },
    {
        id: 15,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F03bf0000-6bec-ac1f-8510-08dc86e2eee7.jpg&w=1920&q=75',
        title: 'Yangi yil kombosi 1',
        info: 'Istalgan uchta pitsa (25 cm) 109 000 so\'mdan boshlab unumli narxda. Kombo 3-6 kishiga mo\'ljallangan',
        price: "151 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>28%</div>,
        priceorg: "109 000 so'm",
    },
    {
        id: 16,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F03bf0000-6bec-ac1f-1835-08dd5243903e.jpg&w=1920&q=75',
        title: 'Ishta-Ha! boksi',
        info: 'Endi tanlanadigan pitsa (20 cm) ham! Yana chitir-chitir kartoshka fri va 3 ta ishtahaochar stripslar. 1-2 kishi uchun ayni muddao!',
        priceorg: <div style={{marginTop:'28px'}}>49 000 so'm</div>,
    },
    {
        id: 17,
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F03650000-6bec-ac1f-3a47-08dad9b3235c.jpg&w=1920&q=75',
        title: 'Gap kombo',
        info: 'O\'zingizga yoqqan 4 ta bellisster va 5 xil pitsadan tanlash mumkin bo\'lgan 2 ta pitsali (25 cm) katta kombo. 6-8 kishilik davra uchun to\'yimli',
        price: "203 000 so'm",
        line: <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTA1IiBoZWlnaHQ9IjIxIiB2aWV3Qm94PSIwIDAgMTA1IDIxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMi4wMDU4NiAxOS4zNTc4TDUuOTQyNTEgMTguMzA5MkMzNS4wMDk4IDEwLjU2NjYgNjQuNjk1MyA1LjM2NTY2IDk0LjY2MzUgMi43NjUyM0wxMDMuNDgyIDIiIHN0cm9rZT0iI0ZGMDAwMCIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />,
        foiz: <div className='foiz'>24%</div>,
        priceorg: "155 000 so'm",
    },
];

function Kombo() {
    return (
        <div>
            <div className='namekoKategory'>Kombo</div>
            <div className='cardsko'>
                {kombo.map((item) => (
                    <Card
                        key={item.id}
                        image={item.image}
                        title={item.title}
                        info={item.info}
                        price={item.price}
                        line={item.line}
                        foiz={item.foiz}
                        priceorg={item.priceorg}
                    />
                ))}
            </div>
        </div>
    );
}

export default Kombo;