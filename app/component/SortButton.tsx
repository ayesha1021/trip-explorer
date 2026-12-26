import type {SortButtonProps} from "../types/trip";
export default function SortButton({onSort}:SortButtonProps){
    return(
        <div className="flex justify-center mb-8">
            <button className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-6 py-3 rounded-lg" onClick={onSort}>
                Sort by Price: Low to High
                </button>
        </div>
    );
};