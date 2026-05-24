import Form from '../Form';
import './style.css'
function SignIn() {

   return (
      <div className="signin">
         <div className="container">
            <div className="signin__grid">
               <div className="signin__side">
                  <Form />
               </div>
               <div className="signin__side">
                  <div className="signin__images">
                     <div className="signin__image">
                        <img src="/images/decor/decor_signin1.jpg" alt="" />
                     </div>
                     <div className="signin__image">
                        <img src="/images/decor/decor_signin2.jpeg" alt="" />
                     </div>
                     <div className="signin__image">
                        <img src="/images/decor/decor_signin3.jpg" alt="" />
                     </div>
                     <div className="signin__image">
                        <img src="/images/decor/decor_singin4.webp" alt="" />
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}

export default SignIn;