import "./style.css";

function Main({ children, padding = false }) {

   return (
      <div className={padding ? 'main padding' : 'main'}>
         {children}
      </div>
   );
}

export default Main;