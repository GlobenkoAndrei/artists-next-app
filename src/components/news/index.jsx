'use client'
import "./style.css"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from 'swiper/modules'

function News({ news }) {

   return (
      <div className="news">
         <div className="container">
            <div className="news__content">
               <div className="shadow"></div>
               <div className="news-swiper__wrapper">
                  <Swiper
                     style={{
                        overflow: 'visible',
                        // '--swiper-wrapper-transition-timing-function': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                     }}
                     modules={[Navigation, Pagination, Autoplay]}
                     spaceBetween={24}
                     slidesPerView={1}
                     speed={800}
                     // navigation={{
                     //    nextEl: '.next-btn',
                     //    prevEl: '.prev-btn',
                     // }}
                     pagination={{ clickable: true }}
                     autoplay={{ delay: 6000 }}
                     // breakpoints={{
                     //    640: { slidesPerView: 1 },
                     //    1024: { slidesPerView: 1 },
                     //    1440: { slidesPerView: 1 }
                     // }}
                     className="news-swiper"
                  >
                     {news?.map((item, index) => (
                        <SwiperSlide key={index}>
                           <div className="news__slide-wrapper">
                              <img
                                 src={item.image}
                                 alt={item.image}
                              />
                              <div className="news__slide-content">
                                 <div className="news__slide-title">{item.title}</div>
                                 <div className="news__slide-text">{item.text}</div>
                              </div>
                           </div>
                        </SwiperSlide>
                     ))}
                  </Swiper>
               </div>
               <div className="news-cards">
                  <div className="news-card">
                     <div className="news-card__image">
                        <img src="/images/news/news_card_weeknd.jpg" alt="" />
                     </div>
                     <div className="news-card__content">
                        <div className="news-card__info">
                           <div className="news-card__title">The Weeknd Expands Global Tour into 2026</div>
                           <div className="news-card__text">The Weeknd is continuing his massive After Hours Til Dawn Tour into 2026, adding new dates across Europe and Latin America. Playboi Carti will join him for several shows, making it one of the biggest global tours currently happening.</div>
                        </div>
                     </div>
                  </div>
                  <div className="news-card">
                     <div className="news-card__image">
                        <img src="/images/news/news_card_carti.jpg" alt="" />
                     </div>
                     <div className="news-card__content">
                        <div className="news-card__info">
                           <div className="news-card__title">Playboi Carti Continues Chart Success in 2026</div>
                           <div className="news-card__text">Playboi Carti is still dominating charts in 2026, with songs from his album MUSIC staying on the Billboard Hot 100. His track “Rather Lie” with The Weeknd reached top positions globally, proving his continued influence in hip-hop.</div>
                        </div>
                     </div>
                  </div>
                  <div className="news-card">
                     <div className="news-card__image">
                        <img src="/images/news/news_card_kendrick.webp" alt="" />
                     </div>
                     <div className="news-card__content">
                        <div className="news-card__info">
                           <div className="news-card__title">Kendrick Lamar in the Center of Drake Feud Debate</div>
                           <div className="news-card__text">Kendrick Lamar remains at the center of the ongoing rap feud with Drake, which continues to spark debate in the music industry. Recently, Jay-Z expressed concern that the conflict has become too personal and harmful, showing how big the situation has grown.</div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}

export default News;