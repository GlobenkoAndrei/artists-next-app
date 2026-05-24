import "./style.css"
function DoubleTitle({ word_1, word_2 }) {


   return (
      <div className="double-title">
         <div className="double-title__first-word">{word_1}</div>
         <div className="double-title__second-work">{word_2}</div>
      </div>
   );
}

export default DoubleTitle;
