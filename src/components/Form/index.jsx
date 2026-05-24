import "./style.css";
function Form() {

   return (
      <form className="form">
         <div className="form__title">Sign In</div>
         <div className="input-field">
            <div className="input-field__name">Enter your name</div>
            <input
               type="text"
               className="input-field__input"
               autoComplete={'none'}
               tabIndex='1'
            />
         </div>
         <div className="input-field">
            <div className="input-field__name">Enter your phone</div>
            <input
               type="text"
               className="input-field__input"
               autoComplete={'none'}
               tabIndex='2'
            />
         </div>
         <div className="input-field">
            <div className="input-field__name">Enter your Email</div>
            <input
               type="email"
               className="input-field__input"
               autoComplete={'none'}
               tabIndex='3'
            />
         </div>
         <button
            className="form__button"
            type={'reset'}
         >
            Submit
         </button>
      </form>
   );
}

export default Form;