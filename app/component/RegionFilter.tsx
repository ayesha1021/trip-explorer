import type {RegionFilterProps} from "../types/trip";

export default function RegionFilter({ selectedRegion, onRegionChange }:RegionFilterProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-[15px] mb-[25px]">

      <h3 className="text-[#17324d] text-lg">Filter by Region</h3>

      <select
        value={selectedRegion}
        onChange={(event) => onRegionChange(event.target.value)}
        className="w-[200px] bg-red-500 text-white p-4 rounded-xl border-2 border-black"
       >
        <option value="All">All</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Middle East">Middle East</option>
      </select>
    </div>
  );
}


