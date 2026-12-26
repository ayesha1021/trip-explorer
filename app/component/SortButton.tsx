import type {SortButtonProps} from "../types/trip";
export default function SortButton({onSort}:SortButtonProps){
    return(
        <div className="sort-button">
            <button onClick={onSort}>
                Sort by Price: Low to High
                </button>
        </div>
    );
};