import { useState } from 'react'
import './Pitsa.css'
import { useEffect } from 'react';

function Card({ image, title, info, price }) {
    return (
        <div className='cardpi'>
            <div className='imgpiBox'><img className='cardpiImg' src={image} alt="" /></div>
            <span className='cardpiName'>{title}</span>
            <div className='infopiBox'><span className='cardpiInfo'>{info}</span></div>
            <div className='cardpiPrice'>{price}</div>
        </div>
    );
}

function Karta({ rasmplus, rasm, nomi, narxi }) {
    return (
        <div className='kartabox'>
            <img className='plus' src={rasmplus} alt="" />
            <div className='masalligladiv'><img className='masalligla' src={rasm} alt="" /></div>
            <div className='masallignomibox'><div className='masallignomi'>{nomi}</div></div>
            <div className='obshinarxibox'><div className='obshinarxi'>{narxi}</div></div>
        </div>
    );
}


const masalliglar = [
    {
        id: 1,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F23016321-023d-44b9-9399-b7424755dcbb.png&w=1920&q=75',
        nomi: 'Kornishon',
        narxi: "2 000 so\'m",
    },
    {
        id: 2,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F2b5936fd-f9ce-4338-a8b4-1b7346a6edfb.png&w=1920&q=75',
        nomi: 'Ananas',
        narxi: "3 000 so\'m",
    },
    {
        id: 3,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F453d2c42-1660-4967-86c3-3d4670e9b211.png&w=1920&q=75',
        nomi: 'Donar go\'shti',
        narxi: "5 000 so\'m",
    },
    {
        id: 4,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F58a9463c-63cd-4c8e-8855-fd91d1281aad.png&w=1920&q=75',
        nomi: 'Kabob',
        narxi: "17 000 so\'m",
    },
    {
        id: 5,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F6b3afc2a-a50b-4d13-86e0-084ab028f63c.png&w=1920&q=75',
        nomi: 'Pomidor',
        narxi: "2 000 so\'m",
    },
    {
        id: 6,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F6c50dde1-0e57-4b34-aaa5-ae240d3dd776.png&w=1920&q=75',
        nomi: 'Kurka',
        narxi: "3 000 so\'m",
    },
    {
        id: 7,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F7925a50b-d5ed-4faf-aaf3-df526693c020.png&w=1920&q=75',
        nomi: 'Halapeno',
        narxi: "2 000 so\'m",
    },
    {
        id: 8,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F958b5d3e-1b7e-4214-8138-a2888ea99961.png&w=1920&q=75',
        nomi: 'Qo\'ziqorinlar',
        narxi: "2 000 so\'m",
    },
    {
        id: 9,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fa07b28ca-c0f3-484b-9bfd-955fc870a1e2.png&w=1920&q=75',
        nomi: 'Tovuqli donar',
        narxi: "5 000 so\'m",
    },
    {
        id: 10,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fa18fae1d-97da-4101-a67b-5bf181713bf1.png&w=1920&q=75',
        nomi: 'Qo\'shimcha pishloq',
        narxi: "7 000 so\'m",
    },
    {
        id: 11,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fa33a7c3a-cd16-4d73-af74-d1bbe6f6db63.png&w=1920&q=75',
        nomi: 'Qalimpiri',
        narxi: "2 000 so\'m",
    },
    {
        id: 12,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fac6c261b-b9ab-475e-a293-5236dc712b4e.png&w=1920&q=75',
        nomi: 'Kolbasa',
        narxi: "3 000 so\'m",
    },
    {
        id: 13,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fbbff8454-0ea0-46a3-84c9-0e7cb29641b8.png&w=1920&q=75',
        nomi: 'Bulg\'or qalampiri',
        narxi: "2 000 so\'m",
    },
    {
        id: 14,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fd98282ae-0891-445e-8d60-7c835b7bf716.png&w=1920&q=75',
        nomi: 'Tovuq filesi',
        narxi: "5 000 so\'m",
    },
    {
        id: 15,
        rasmplus: 'https://cdn-icons-png.flaticon.com/128/992/992651.png',
        rasm: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Feb86753f-0bff-4b65-967f-c5e4a4e147ee.png&w=1920&q=75',
        nomi: 'Mol go\'shti',
        narxi: "5 000 so\'m",
    },
]

const pitsa = [
    {
        id: 1,
        title: 'Texascha grill',
        price: "69 000 so'm",
        info: 'Kabob go\'shti, kornishonlar, qizil piyoz, pomidorlar va dudli ta\'mga ega grill sousi.',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F1f4b1bb5-0c01-4bee-8816-d8e4f662e979.jpg&w=1920&q=100',
    },
    {
        id: 2,
        title: '4 pishloqli 🌱',
        price: "69 000 so'm",
        info: 'Cheddar, parmezan, yangi motsarellali sharchalar va motsarella pishlog\'i',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fb3635a5f-1556-47e8-a600-d88dd8170b36.jpg&w=1920&q=100',
    },
    {
        id: 3,
        title: 'Pepperoni',
        price: "56 000 so'm",
        info: 'Pepperoni, motsarella pishlog\'i va tomat sousi',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F601282db-7274-43e4-ac74-e8987d53dd6e.jpg&w=1920&q=100',
    },
    {
        id: 4,
        title: 'Cheddar donar',
        price: "69 000 so'm",
        info: 'Donar go\'shti va chedder pishloq sousi, bulg\'or qalampiri, qizil piyoz',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F33b46d3a-a289-4971-88f5-bd0a3807785c.jpg&w=1920&q=100',
    },
    {
        id: 5,
        title: 'Bellissimo',
        price: "69 000 so'm",
        info: 'Mol go\'shti, kurka lahmi, pepperoni, qo\'ziqorinlar, zaytunlar va bulg\'or qalampiri',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fcd4ec26b-2bd5-4416-b50b-46e0f8ac5ed8.jpg&w=1920&q=100',
    },
    {
        id: 6,
        title: 'Go\'shtli miks',
        price: "104 000 so'm",
        info: '4 ta pitsa bittada: donar, kabob, dabl chizburger va klassik pepperoni',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fc14e362c-57a5-49fd-9a80-b14ce099b777.jpg&w=1920&q=100',
    },
    {
        id: 7,
        title: 'Donar pitsa',
        price: "69 000 so'm",
        info: 'Donar go\'shti, bulg\'or qalampiri va piyoz',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F405e4be1-3493-49d2-ab92-4eb256200ac5.jpg&w=1920&q=100',
    },
    {
        id: 8,
        title: 'Meniki! pitsasi',
        price: "63 000 so'm",
        info: '“Meniki!” pitsasi - ko\'ngil sevimli pitsangizni tusaganda! O\'z mukammal pitsangizni yig\'ing.',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F109ce798-0c83-45f4-9ae4-e67e205cad10.jpg&w=1920&q=100',
    },
    {
        id: 9,
        title: 'Pishloqli pitsa 🌱 👶',
        price: "39 000 so'm",
        info: 'Motsarella, alfredo va maxsus sous',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Ffd253a59-c094-468e-bb31-bda637aa9dcd.jpg&w=1920&q=100',
    },
    {
        id: 10,
        title: 'Mr. Pep 👶',
        price: "39 000 so'm",
        info: 'Pepperoni va motsarella pishlog\'i. Pitsa maxsus bo\'yaladigan qutida tortiladi!',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fbd276106-b16a-4c07-a963-1ccffef5e30d.jpg&w=1920&q=100',
    },
    {
        id: 11,
        title: 'Frimen 👶',
        price: "39 000 so'm",
        info: 'Kartoshka fri va sosiskalar. Pitsa maxsus bo\'yaladigan qutida tortiladi!',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F1b7c0cde-d2e7-4f96-9e5e-bd303bd4c11f.jpg&w=1920&q=100',
    },
    {
        id: 12,
        title: 'To\'rt fasl',
        price: "104 000 so'm",
        info: '4 ta pitsa bittada: kebab, pepperoni, tovuq va qo\'ziqorinlar, margarita',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F94844930-5c66-4c12-a670-93b048169dbe.jpg&w=1920&q=100',
    },
    {
        id: 13,
        title: 'Alfredo',
        price: "56 000 so'm",
        info: 'Tovuq go\'shti va qo\'ziqorinlar, barchasi alfredo sousi ostida',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F49146c0e-fe2f-424a-a5b0-c167af6da6a1.jpg&w=1920&q=100',
    },
    {
        id: 14,
        title: 'Pishloqli jo\'ja 👶',
        price: "56 000 so'm",
        info: 'Tovuq lahmi va yetilib pishgan pomidorlar maxsus pishloqli sous ostida',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F17126e05-7876-45a6-be19-e6d0af0328a4.jpg&w=1920&q=100',
    },
    {
        id: 15,
        title: 'Dabl pepperoni',
        price: "69 000 so'm",
        info: 'Klassik pepperoni pitsasidan ikki hissa ko\'proq pepperoni!',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F23138748-1bff-4994-b42b-cf7044ed4e0d.jpg&w=1920&q=100',
    },
    {
        id: 16,
        title: 'Ranch jo\'jacha',
        price: "56 000 so'm",
        info: 'Tovuq lahmi va pomidorlar ishtahaochar ranch sousi ostida',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F0a6ad3e4-3cac-40d4-a278-13416f28b5fe.jpg&w=1920&q=100',
    },
    {
        id: 17,
        title: 'Halapeno 🌶',
        price: "63 000 so'm",
        info: 'Kurka go\'shti, mol go\'shti, halapenyo va piyoz barbekyu sousi ostida',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F84e3a554-551a-45f6-9ac1-9c7870aa6f14.jpg&w=1920&q=100',
    },
    {
        id: 18,
        title: 'Meksikancha 🌶',
        price: "63 000 so'm",
        info: 'Mol go\'shti, pepperoni, qarsildoq halapenyolar, piyoz va bulg\'or qalampiri barbekyu sousi ostida',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F07b2af79-95e0-48ae-8962-3b29fdfcb6d4.jpg&w=1920&q=100',
    },
    {
        id: 19,
        title: 'Margarita 🌱',
        price: "49 000 so'm",
        info: 'Yetilib pishgan pomidorlar va oregano, motsarella hamda tomat sousi',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fd356188d-b9b4-4c06-9251-4429a17adfd5.jpg&w=1920&q=100',
    },
    {
        id: 20,
        title: 'Barbekyu tovuq',
        price: "56 000 so'm",
        info: 'Tovuq lahmi va shalot piyozi barbekyu sousi ostida',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F18dcffd2-c192-4811-8698-68c8a51cdb34.jpg&w=1920&q=100',
    },
    {
        id: 21,
        title: 'Tovuq va qo\'ziqorinlar',
        price: "56 000 so'm",
        info: 'Oregano sepilgan yumshoqqina tovuq lahmi va qo\'ziqorinlar',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F15f8411b-947d-405b-9c78-016711ba8da1.jpg&w=1920&q=100',
    },
    {
        id: 22,
        title: 'Kombo',
        price: "63 000 so'm",
        info: 'Kurka filesi, pepperoni, tovuq filesi va motsarella pishlog\'i tomat sousi bilan',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F0c3ac5fd-3915-42a6-8bca-dd74ae0fcef4.jpg&w=1920&q=100',
    },
    {
        id: 23,
        title: 'Kebab',
        price: "63 000 so'm",
        info: 'Kabob go\'shti, qarsildoq bulg\'or qalampiri, pomidorlar va piyoz',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fd0d3d914-a239-428b-b493-ad80516bb39f.jpg&w=1920&q=100',
    },
    {
        id: 24,
        title: 'Dabl chizburger',
        price: "69 000 so'm",
        info: 'Mol go\'shti shalot piyozi, pomidorlar va burger sousi uyg\'unligida',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F32dd0b5b-8fc0-400d-8ad0-cf929a2538ed.jpg&w=1920&q=100',
    },
    {
        id: 25,
        title: 'Gavaycha',
        price: "56 000 so'm",
        info: 'Ashaddiy taomsevarlar uchun! Shirin, sersharbat ananas ishtahaochar kurka go\'shti bilan uyg\'unlikda',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fdd24081f-68dd-46e0-b7a1-6d7ed3e1ac1b.jpg&w=1920&q=100',
    },
    {
        id: 26,
        title: 'Vegaboom',
        price: "63 000 so'm",
        info: 'Qo\'ziqorinlar, qarsildoq bulg\'or qalampiri, zaytunlar, shalot piyozi, oregano',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fb50af92d-1c52-499e-8408-348cede05938.jpg&w=1920&q=100',
    },
    {
        id: 27,
        title: 'Tovuqli donar',
        price: "69 000 so'm",
        info: 'Tovuqli donar, aysberg, piyoz va pomidorlar, yana burger va ranch souslari',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F5fb58b09-5c77-44de-8de8-f1be55c2aef1.jpg&w=1920&q=100',
    },
    {
        id: 28,
        title: '50 ga 50',
        price: "104 000 so'm",
        info: 'Tanlash qiyin bo\'lganida - yarim-yarim qilib pitsa (35 cm) yig\'ing!',
        image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F30a219fa-4065-4390-9fb7-d71b5d6974e2.jpg&w=1920&q=100',
    },
];

function Pitsa() {
    const [wopen, setWopen] = useState(false);
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") {
                setWopen(false);
            }
        };

        document.addEventListener("keydown", handleEsc);
        return () => {
            document.removeEventListener("keydown", handleEsc);
        };
    }, []);
    return (
        <div>
            <div className='namepiKategory'>Pitsa</div>
            <div>
                <div onClick={() => setWopen(true)} className='cardspi'>
                    {pitsa.map((item) => (
                        <Card
                            key={item.id}
                            image={item.image}
                            title={item.title}
                            info={item.info}
                            price={item.price}
                        />
                    ))}
                </div>
                {wopen && (
                    <div onClick={() => setWopen(false)} className='tashqidiv'>
                        <div onClick={(e) => e.stopPropagation()} className='ichkidiv'>
                            <div style={{ width: '50%' }}>
                                <img style={{ height: '238px', margin: '25px 0 66px 46px' }} src="https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F1f4b1bb5-0c01-4bee-8816-d8e4f662e979.jpg&w=1920&q=100" alt="" />
                                <div style={{ margin: '0 0 0 25px', width: '400px' }}>
                                    <div style={{ fontSize: '28px', fontWeight: '900' }}>Texascha grill</div>
                                    <div style={{ fontSize: '17px', color: '#828282', margin: '10px 0 16px 1px' }}>Kabob go'shti, kornishonlar, qizil piyoz, pomidorlar va dudli ta'mga ega grill sousi.</div>
                                    <div style={{ height: '1px', width: '100%', backgroundColor: '#d3d3d3ff' }}></div>
                                    <div style={{ margin: '16px 0 14px 0' }}>
                                        <span style={{ fontSize: '17px', fontWeight: '600', color: '#2b2b2bff' }}>Tanlangan bort:</span>
                                        <span style={{ fontSize: '17px', color: '#828282' }}>   Oddiy bort</span>
                                    </div>
                                    <div>
                                        <span style={{ fontSize: '17px', fontWeight: '600', color: '#2b2b2bff' }}>Masalliqlar:</span>
                                        <span style={{ fontSize: '17px', color: '#828282' }}>   Tanlanmagan</span>
                                    </div>
                                    <div style={{ fontSize: '28px', fontWeight: '600', margin: '40px 0 0 0', color: '#2b2b2bff' }}>
                                        69 000 so'm
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div style={{ display: 'flex', margin: '18px 0 0 0', gap: '284px', alignItems: 'center' }}>
                                    <div style={{ fontSize: '20px', fontWeight: '900', marginTop: '4px' }}>Pitsa kattaligi</div>
                                    <img onClick={() => setWopen(false)} className='closeimg' src="https://cdn-icons-png.flaticon.com/128/2734/2734822.png" alt="" />
                                </div>
                                <div className='box3btn'>
                                    <div style={{ height: '42px', display: 'flex', alignItems: 'center', width: '138px', backgroundColor: '#fff', borderRadius: '21px', justifyContent: 'center' }}>
                                        Kichkina
                                    </div>
                                    <div style={{ height: '42px', color: '#828282', display: 'flex', alignItems: 'center', width: '138px', borderRadius: '21px', justifyContent: 'center' }}>
                                        O'rtacha
                                    </div>
                                    <div style={{ height: '42px', color: '#828282', display: 'flex', alignItems: 'center', width: '138px', borderRadius: '21px', justifyContent: 'center' }}>
                                        Katta
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div className='box2btn'>
                                        <div style={{ height: '42px', display: 'flex', alignItems: 'center', width: '115px', backgroundColor: '#fff', borderRadius: '21px', justifyContent: 'center' }}>
                                            Yupqa
                                        </div>
                                        <div style={{ height: '42px', color: '#828282', display: 'flex', alignItems: 'center', width: '115px', borderRadius: '21px', justifyContent: 'center' }}>
                                            Qalin
                                        </div>
                                    </div>
                                    <div className='bort'>
                                        <img style={{height: '20px'}} src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAxNSAxNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTguMjM0OTkgMi42MDAwMkwzLjQ0NTgzIDcuNjY5MTlDMy4yNjQ5OSA3Ljg2MTY5IDMuMDg5OTkgOC4yNDA4NiAzLjA1NDk5IDguNTAzMzZMMi44MzkxNiAxMC4zOTM0QzIuNzYzMzMgMTEuMDc1OSAzLjI1MzMzIDExLjU0MjUgMy45Mjk5OSAxMS40MjU5TDUuODA4MzMgMTEuMTA1QzYuMDcwODMgMTEuMDU4NCA2LjQzODMzIDEwLjg2NTkgNi42MTkxNiAxMC42Njc1TDExLjQwODMgNS41OTgzNkMxMi4yMzY3IDQuNzIzMzYgMTIuNjEgMy43MjU4NiAxMS4zMjA4IDIuNTA2NjlDMTAuMDM3NSAxLjI5OTE5IDkuMDYzMzMgMS43MjUwMiA4LjIzNDk5IDIuNjAwMDJaIiBzdHJva2U9IiMyOTJEMzIiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CjxwYXRoIGQ9Ik03LjQzNTgyIDMuNDQ1ODZDNy42ODY2NSA1LjA1NTg2IDguOTkzMzIgNi4yODY2OSAxMC42MTUgNi40NTAwMyIgc3Ryb2tlPSIjMjkyRDMyIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMi4yNSAxMy4zMzMzSDEyLjc1IiBzdHJva2U9IiMyOTJEMzIiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPg==" alt="" />
                                        <div style={{ fontWeight: '600' }}>
                                            Bortni o'zgartirish
                                        </div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '176px', marginTop: '28px' }}>
                                    <div style={{ fontSize: '19px', fontWeight: '900' }}>
                                        Masalliqlarni tanlang
                                    </div>
                                    <div style={{ height: '35px', width: '70px', backgroundColor: '#ffc600', fontWeight: '700', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        0 / 15
                                    </div>
                                </div>
                                <div className='kartabigbox'>
                                    {masalliglar.map((items) => (
                                        <Karta
                                            kalit={items.id}
                                            rasmplus={items.rasmplus}
                                            rasm={items.rasm}
                                            nomi={items.nomi}
                                            narxi={items.narxi}
                                        />
                                    ))}
                                </div>
                                <div>
                                    <button className='btnkarzina'>
                                        Savatga qo'shish
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Pitsa;