import Link from "next/link";

import { Trip } from "../types/trip";

export default function TripCard(props : Trip)
{
    return(
        <div className="bg-white rounded-2xl shadow-md">
            <img src={props.imageUrl}
            alt={props.name}/>
            <h2>{props.name}</h2>
            <p>{props.description}</p>
            <p>Price: AED{props.price}</p>
            <p>Duration: {props.duration}</p>
            <p>Description:{props.description}</p>
             <Link href={`/trips/${props.slug}`}>
        View Details
      </Link>
        </div>
    );

};
