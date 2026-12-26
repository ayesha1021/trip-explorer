
import trips from "../../data/trips";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};
export function generateStaticParams(){
  return trips.map((trip) =>
  ({slug:trip.slug})
  );
}
export default async function TripDetail({ params }: PageProps) {

  // Get the slug from the URL
  const { slug } = await params;

  // Find the trip matching the slug
  const trip = trips.find((item) => item.slug === slug);

  // If trip does not exist, show 404
  if (!trip) {
    notFound();
  }

  return (
    <main className="max-w-4xl mx-auto p-8">

      <img
        src={trip.imageUrl}
        alt={trip.name}
        className="w-full h-80 object-cover rounded-lg"
      />

      <h1 className="text-3xl font-bold mt-6">
        {trip.name}
      </h1>

      <p className="mt-3">
        Region: {trip.region}
      </p>

      <p>
        Duration: {trip.duration}
      </p>

      <p>
        Price: AED {trip.price}
      </p>

      <p className="mt-4">
        {trip.description}
      </p>

    </main>
  );
}
