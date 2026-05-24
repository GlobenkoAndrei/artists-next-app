import Link from 'next/link';
import './style.css'
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import DoubleTitle from '../DoubleTitle';
function TopAlbums() {

   return (
      <div className="top-concerts">
         <div className="container">
            <div className="top-concerts__content">
               <div className="concert">
                  <Link
                     className="concert__video"
                     href={'https://youtu.be/D0PnOMEruMA'}
                     target={'_blank'}
                  >
                     <img src="/images/concerts/playboi_rolling_loud_2025.jpg" alt="" />
                     <ArrowRightIcon className="concert__video-icon" />
                  </Link>
                  <div className="concert__info">
                     <div className="concert__artist">PLayboi Carti</div>
                     <div className="concert__place">Rolling Loud Cali</div>
                     <div className="concert__year">concert year: 2025</div>
                     <div className="concert__visitors">Visitors: 60,000–70,000</div>
                  </div>
               </div>
               <div className="concert">
                  <Link
                     className="concert__video"
                     href={'https://youtu.be/9rhadTURsrw'}
                     target={'_blank'}
                  >
                     <img src="/images/concerts/the_weeknd_super_bowl_2021.webp" alt="" />
                     <ArrowRightIcon className="concert__video-icon" />
                  </Link>
                  <div className="concert__info">
                     <div className="concert__artist">The Weeknd</div>
                     <div className="concert__place">Super Bowl Halftime Show</div>
                     <div className="concert__year">concert year: 2021</div>
                     <div className="concert__visitors">Visitors: 25,000</div>
                  </div>
               </div>
               <div className="concert">
                  <Link
                     className="concert__video"
                     href={'https://youtu.be/vC3_mnF3Fc0'}
                     target={'_blank'}
                  >
                     <img src="/images/concerts/the_weeknd_sofi_stadium_202.jpeg" alt="" />
                     <ArrowRightIcon className="concert__video-icon" />
                  </Link>
                  <div className="concert__info">
                     <div className="concert__artist">The Weeknd</div>
                     <div className="concert__place">SoFi Stadium Concert</div>
                     <div className="concert__year">concert year: 2022</div>
                     <div className="concert__visitors">Visitors: 70,000</div>
                  </div>
               </div>
               <div className="concert">
                  <Link
                     className="concert__video"
                     href={'https://youtu.be/fWZXdz6-tFQ'}
                     target={'_blank'}
                  >
                     <img src="/images/concerts/kendrick_lamar_the_big_steppers_tour_2023.jpg" alt="" />
                     <ArrowRightIcon className="concert__video-icon" />
                  </Link>
                  <div className="concert__info">
                     <div className="concert__artist">Kendrick Lamar</div>
                     <div className="concert__place">The Big Steppers Tour</div>
                     <div className="concert__year">concert year: 2023</div>
                     <div className="concert__visitors">Visitors: 15,000 – 20,000</div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}

export default TopAlbums;