'use client'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import "./style.css"

export default function ImageSlider({ list }) {
   return (
      <div className="container">
         <div className="swiper__container">
            <Swiper
               style={{
                  overflow: 'visible',
                  '--swiper-wrapper-transition-timing-function': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
               }}
               modules={[Navigation, Pagination]}
               spaceBetween={24}
               slidesPerView={1}
               speed={800}
               navigation={{
                  nextEl: '.next-btn',
                  prevEl: '.prev-btn',
               }}
               pagination={{ clickable: true }}
               autoplay={{ delay: 4000 }}
               breakpoints={{
                  640: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
                  1440: { slidesPerView: 4 }
               }}
               className="artist-swiper"
            >
               {list.map((image, index) => (
                  <SwiperSlide key={index}>
                     <div className="slide-wrapper">
                        <img
                           src={image.image}
                           alt={image.artist}
                        />
                     </div>
                  </SwiperSlide>
               ))}
               <div className="prev-btn">
                  <svg width="24" height="24" fill="currentColor">
                     <path d="M15 18l-6-6 6-6" />
                  </svg>
               </div>
               <div className="next-btn">
                  <svg width="24" height="24" fill="currentColor">
                     <path d="M9 18l6-6-6-6" />
                  </svg>
               </div>
            </Swiper>
         </div>
      </div>
   )
}
