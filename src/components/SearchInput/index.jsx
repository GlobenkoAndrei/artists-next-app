import SearchIcon from '@mui/icons-material/Search';
import "./style.css"
function SearchInput() {

   return (
      <div className="search-input__wrapper">
         <SearchIcon className='search-input__icon' />
         <input
            type="text"
            className="search-input"
            placeholder='Search'
         />
      </div>
   );
}

export default SearchInput;