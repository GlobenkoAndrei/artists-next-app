import Link from "next/link";
import "./style.css";
function LinkButton({ children, icon, color = 'transparent', link = '' }) {

   return (
      <Link
         className="link-button"
         href={link}
         target={link ? '_blank' : '_self'}
      >
         <div
            className="link-button__hover"
            style={{
               background: color
            }}
         ></div>
         <div
            className="like-button__icon"
            style={{
               background: color,
            }}
         >
            {icon}
         </div>
         <div className="like-button__label">{children}</div>
      </Link>
   );
}

export default LinkButton;