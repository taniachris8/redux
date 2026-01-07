import { clearSearch, setSearchTerm } from "../../state/actions/actionCreator";
import { useDispatch } from "react-redux";

type SearchFilterProps = {
  searchTerm: string;
};

export function SearchFilter({ searchTerm }: SearchFilterProps) {
  const dispatch = useDispatch();
  return (
    <>
      <div className="search-input-container">
        <form action="" className="search-form">
          <input
            name="search-term"
            className="search-input"
            placeholder="Поиск услуг..."
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            value={searchTerm}
          />
        </form>
        <img
          src="/icons/icons8-close-50.png"
          alt="Cancel Search"
          className="cancel-search-btn"
          onClick={() => dispatch(clearSearch())}
        />
      </div>
    </>
  );
}
