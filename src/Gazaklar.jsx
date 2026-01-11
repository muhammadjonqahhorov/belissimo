import { useState } from 'react';
import './Gazaklar.css';
import { useEffect } from 'react';

function Card({ image, title, info, price }) {
  return (
    <div className='cardga'>
      <div className='imggaBox'><img className='cardgaImg' src={image} alt="" /></div>
      <span className='cardgaName'>{title}</span>
      <div className='infogaBox'><span className='cardgaInfo'>{info}</span></div>
      <div className='cardgaPrice'>{price}</div>
    </div>
  );
}


const gazaklar = [
  {
    id: 1,
    title: 'Go\'shtli Chiabatta',
    price: "36 000 so'm",
    info: 'Go\'shtsevarlar uchun: pepperoni va kabob go\'shti bo\'rsildoq chiabattada. Yana bulg\'or qalampiri, burger sousi va pishloq mujassam.',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F612ab9b5-1cbf-494a-aa65-6bc7f0373444.jpg&w=1920&q=75',
  },
  {
    id: 2,
    title: 'Pikant Chiabatta',
    price: "34 000 so'm",
    info: 'Bo\'rsildoq chiabatta donar go\'shti, pishloq, ranch, BBQ sousi bilan. Ishtahaochar kornishonlar, halapenyo ham bor. Xushbo\'y va chitir-chitir.',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fc2f51f99-49b6-45d3-bded-67a5d21ad4eb.jpg&w=1920&q=75',
  },
  {
    id: 3,
    title: 'Pishloqli Chiabatta',
    price: "29 000 so'm",
    info: 'Bo\'rsildoq, chitir-chitir chiabatta bulochkasi, ichida uchta pishloq - motsarella, cheddar va parmezan bilan. Go\'shtsiz ham to\'yimli.',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F4313a341-dc2e-4e0a-a33e-0b3a8b19c1c2.jpg&w=1920&q=75',
  },
  {
    id: 4,
    title: 'Kartoshka fri 👶',
    price: "19 000 so'm",
    info: 'To\'g\'ri pechdan olingan chitir-chitir kartoshka',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F02b6e2a7-787c-46cb-b5b3-2dfafb6d23e2.jpg&w=1920&q=75',
  },
  {
    id: 5,
    title: 'Jaydari kartoshka',
    price: "19 000 so'm",
    info: 'Pechdan qizig\'ida olingan qarsildoq jaydari kartoshka',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F6a0457e3-5606-4bf1-a8ed-ade0a5dc3485.jpg&w=1920&q=75',
  },
  {
    id: 6,
    title: 'Pepperoni rollar 12 ta',
    price: "35 000 so'm",
    info: 'Pepperoni, pishloq va mayin ranch sousi chitir-chitir xamirda',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F5aabe16c-ace1-40af-9225-8342ce4533ab.jpg&w=1920&q=75',
  },
  {
    id: 7,
    title: 'Grill bellisster',
    price: "29 000 so'm",
    info: 'Dudli grill sous, kornishon va pomidorli mol go\'shti. Barchasi cho\'ziluvchan pishloq bilan qoplanadi, tortilyaga o\'raladi va pechda yopiladi.',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fdace3fca-88fd-425e-a142-e4bd8ac0ca17.jpg&w=1920&q=75',
  },
  {
    id: 8,
    title: 'Tovuqli bellisster',
    price: "27 000 so'm",
    info: 'Xushxo\'r tovuq go\'shti, pomidorlar, ranch sousi va ko\'p pishloq - barchasi tandirda yopilgan tortilyaga o\'ralgan',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F383534d2-68d6-43bb-8ca2-45127018845c.jpg&w=1920&q=75',
  },
  {
    id: 9,
    title: 'Go\'shtli bellisster',
    price: "29 000 so'm",
    info: 'Donar go\'shti pomidor, piyoz va barbekyu sousi bilan. Tortilyaga o\'raladi va pechda yopiladi',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F5f20fa5f-87a6-4956-9884-6ebcf76531aa.jpg&w=1920&q=75',
  },
  {
    id: 10,
    title: 'Shef\'dan bellisster',
    price: "27 000 so'm",
    info: 'Tovuqli donar, pomidorlar, aysberg va pishloqli sous. Barchasi tortilyaga o\'ralgan va pechda yopilgan',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F4aeb4e3d-672d-4697-8be2-566235d329e3.jpg&w=1920&q=75',
  },
  {
    id: 11,
    title: 'Alfredo pasta',
    price: "35 000 so'm",
    info: 'Fusilli pastasi kurka go\'shti va yangi shampinyonlar bilan hamda motsarella pishlog\'i ostida',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Faa3dfa3c-badd-4d96-99a1-1c6e2f09b42d.jpg&w=1920&q=75',
  },
  {
    id: 12,
    title: 'Bayts barbekyu 🌶',
    price: "39 000 so'm",
    info: 'Tovuq go\'shti, ananas va achchiq halapenyolar motsarella pishlog\'i va barbekyu sousi bilan qoplab pishirilgan taom',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fc9bc5494-548f-4287-905b-93e9689ae436.jpg&w=1920&q=75',
  },
  {
    id: 13,
    title: 'Pishloqli baytslar',
    price: "37 000 so'm",
    info: 'Chitir-chitir stripslar, kurka go\'shti va pomidorlar motsarella va pishloq sousi ostida, pechda pishirilgan',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fd0dcf2c3-749c-49bd-a27f-9359d7eab013.jpg&w=1920&q=75',
  },
  {
    id: 14,
    title: 'Tovuqli stripslar 3 ta',
    price: "21 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fe83b5a8f-f0c0-4c81-bb1e-9ee88475f9b7.jpg&w=1920&q=75',
  },
  {
    id: 15,
    title: 'Tovuqli stripslar 5 ta',
    price: "29 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F45458d7f-4661-4107-9bd5-b007f7c28f79.jpg&w=1920&q=75',
  },
  {
    id: 16,
    title: 'Tovuqli stripslar 8 ta',
    price: "42 000 so'm",
    info: '',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F95332ad5-f444-41ed-8d80-f2f740e94b28.jpg&w=1920&q=75',
  },
  {
    id: 17,
    title: 'Tovuqli popperslar',
    price: "24 000 so'm",
    info: 'Chitir-chitir qobiqdagi tovuq lahmi. Barbekyu sousi bilan tortiladi!',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F9e629de6-027e-431c-b3d3-bc2762b8238c.jpg&w=1920&q=75',
  },
  {
    id: 18,
    title: 'Qanotchalar 3 ta',
    price: "21 000 so'm",
    info: 'Tovuq qanotchalari barbekyu sousi ostida -- shunchalar mazaliki, voh-voh! Ranch sousi bilan lazzatliroq',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fd43794b0-c30d-489e-949f-726d9bb83d5d.jpg&w=1920&q=75',
  },
  {
    id: 19,
    title: 'Qanotchalar 5 ta',
    price: "34 000 so'm",
    info: 'Tovuq qanotchalari barbekyu sousi ostida -- shunchalar mazaliki, voh-voh! Ranch sousi bilan lazzatliroq',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fb1b3f8c5-3d6c-4bab-87b6-0805ac1d23a3.jpg&w=1920&q=75',
  },
  {
    id: 20,
    title: 'Qanotchalar 8 ta',
    price: "49 000 so'm",
    info: 'Tovuq qanotchalari barbekyu sousi ostida -- shunchalar mazaliki, voh-voh! Ranch sousi bilan lazzatliroq',
    image: 'https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2Fe0e92f4c-2126-4652-94d6-5d54aba1ba14.jpg&w=1920&q=75',
  },
];

function Gazaklar() {
  const [eopen, setEopen] = useState(false);
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setEopen(false);
      }
    };

    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <div>
      <div className='namegaKategory'>Gazaklar</div>
      <div onClick={() => setEopen(true)} className='cardsde'>
        {gazaklar.map((item) => (
          <Card
            key={item.id}
            image={item.image}
            title={item.title}
            info={item.info}
            price={item.price}
          />
        ))}
      </div>
      {eopen && (
        <div onClick={() => setEopen(false)} className='bigboxgazak'>
          <div onClick={(e) => e.stopPropagation()} className='miniboxgazak'>
            <div onClick={() => setEopen(false)} className='closestrelka'>
              <img style={{ height: '30px' }} src="https://cdn-icons-png.flaticon.com/128/14034/14034682.png" alt="" />
            </div>
            <div style={{ display: 'flex' }}>
              <div>
                <img style={{ width: '400px', margin: '0 0 0 22px', position: 'relative', top: '64px' }} src="https://bellissimo.uz/_next/image?url=https%3A%2F%2Fio.bellissimo.uz%2Fimages%2F612ab9b5-1cbf-494a-aa65-6bc7f0373444.jpg&w=1920&q=100" alt="" />
              </div>
              <div>
                <div style={{ margin: '90px 0 0 30px', width: '400px' }}>
                  <div style={{ fontSize: '28px', fontWeight: '800', margin: '0 0 6px 0' }}>Go'shtli Chiabatta</div>
                  <div style={{ fontSize: '18px', color: '#828282' }}>Go'shtsevarlar uchun: pepperoni va kabob go'shti bo'rsildoq chiabattada. Yana bulg'or qalampiri, burger sousi va pishloq mujassam.</div>
                  <div style={{ fontSize: '22px', margin:'10px 0 44px 0' }}>36 000 so'm</div>
                  <button className='btnsavatgazak'>Savatga qo'shish</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gazaklar;