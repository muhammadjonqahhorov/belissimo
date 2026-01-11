import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import './Karusel.css'

import { Navigation, Pagination, Autoplay } from "swiper/modules";

const Karusel = () => {
    return (
            <div className="all">
                <Swiper className="sweper"
                    modules={[Navigation, Pagination, Autoplay]}
                    onSlideChange={(Swiper) => {
                        Swiper.slides.forEach(slide => {
                            slide.style.opacity = '0.35';
                        });
                    Swiper.slides[Swiper.activeIndex].style.opacity = '1';
                    }}
                    spaceBetween={12}
                    slidesPerView={1}
                    centeredSlides={true}
                    loopAdditionalSlides={2}
                    watchOverflow={false}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 10000 }}
                    loop={true}
                >
                    <SwiperSlide>
                        <img className="rasm" src="https://bellissimo.uz/_next/image?url=https%3A%2F%2Fbellissimo.fra1.digitaloceanspaces.com%2Fcontent-io%2F46c67a8b-96b3-46fe-bc97-6cbb02a20a07.jpg&w=1920&q=75" alt="" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img className="rasm" src="https://bellissimo.uz/_next/image?url=https%3A%2F%2Fbellissimo.fra1.digitaloceanspaces.com%2Fcontent-io%2F14e5aa62-593f-4f40-b855-224570ab0873.jpg&w=1920&q=75" alt="" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img className="rasm" src="https://bellissimo.uz/_next/image?url=https%3A%2F%2Fbellissimo.fra1.digitaloceanspaces.com%2Fcontent-io%2F2b36fcbe-cca1-43cf-ba56-fb13ef68ddce.jpg&w=1920&q=75" alt="" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img className="rasm" src="https://bellissimo.uz/_next/image?url=https%3A%2F%2Fbellissimo.fra1.digitaloceanspaces.com%2Fcontent-io%2F4c1ea098-9988-4416-90b7-53536ab66293.jpg&w=1920&q=75" alt="" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img className="rasm" src="https://bellissimo.uz/_next/image?url=https%3A%2F%2Fbellissimo.fra1.digitaloceanspaces.com%2Fcontent-io%2Fb0bcd591-e955-4ec6-80a0-e76fad65fd88.jpg&w=1920&q=75" alt="" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img className="rasm" src="https://bellissimo.uz/_next/image?url=https%3A%2F%2Fbellissimo.fra1.digitaloceanspaces.com%2Fcontent-io%2Fc91b410c-a3b9-4fdf-887c-43b2c4aad2dd.jpg&w=1920&q=75" alt="" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img className="rasm" src="https://bellissimo.uz/_next/image?url=https%3A%2F%2Fbellissimo.fra1.digitaloceanspaces.com%2Fcontent-io%2Fb5746673-ba47-4a66-aa91-379687119236.jpg&w=1920&q=75" alt="" />
                    </SwiperSlide>
                </Swiper>
            </div>
    );
};

export default Karusel;