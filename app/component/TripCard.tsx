import Link from "next/link";

import { Trip } from "../types/trip";

export default function TripCard(props : Trip)
{
    return(
        <div className="overflow-hidden pb-5">
            <img className="w-full h-56 object-cover" src={props.imageUrl}
            alt={props.name}/>
            <h2 className="text-xl font-bold px-4 pt-4 pb-2">{props.name}</h2>
            <p className="px-4 py-1 text-slate-500">{props.description}</p>
            <p className="px-4 py-1 text-slate-500">Price: AED{props.price}</p>
            <p className="px-4 py-1 text-slate-500">Duration: {props.duration}</p>
             <Link className="inline-block mx-4 mt-3 text-teal-600 font-semibold" href={`/trips/${props.slug}`}>
        View Details
      </Link>
        </div>
    );

};
