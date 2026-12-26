import type {Trip} from  "../types/trip";

import TripCard from "./TripCard";

interface TripListProps {
  trips: Trip[];
}
export default function TripList({ trips } : TripListProps) {
    return (
        <div className="grid grid-cols-1 min-[601px]:grid-cols-2 min-[901px]:grid-cols-3 gap-[25px] mt-[25px]">
            {trips.map((trip) => (
                <TripCard key={trip.id} {...trip} />
            ))}
        </div>
    );
};
