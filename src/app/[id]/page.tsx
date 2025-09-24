import Link from "next/link";
import { properties } from "../properties/page"; // path may vary
import { propertyDetails } from "@component/property_Details_page"; // adjust path if needed

interface PropertyDetailPageProps {
  params: { id: string };
}

export default function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const property = properties.find((p) => p.id === params.id);
  const details = propertyDetails.find((d) => d.id === params.id);

  if (!property || !details) {
    return <div className="text-center text-red-500 py-20">Property not found</div>;
  }

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold">{property.title}</h1>
      <p className="text-gray-600">{property.location}</p>
      <p className="text-2xl font-semibold text-blue-600 mt-2">💰 {property.price}</p>

      {/* Gallery */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div>
          <img src={details.gallery.bedroom} alt="Bedroom" className="rounded-lg object-cover h-48 w-full" />
          <p className="text-center mt-2">🛏️ Bedroom</p>
        </div>
        <div>
          <img src={details.gallery.kitchen} alt="Kitchen" className="rounded-lg object-cover h-48 w-full" />
          <p className="text-center mt-2">🍳 Kitchen</p>
        </div>
        <div>
          <img src={details.gallery.living} alt="Living" className="rounded-lg object-cover h-48 w-full" />
          <p className="text-center mt-2">🛋️ Living Room</p>
        </div>
      </div>

      {/* Description */}
      <div className="mt-6">
        <p className="text-gray-700">{details.description}</p>
      </div>

      {/* Back Button */}
      <div className="mt-10">
        <Link href="/properties">
          <button className="btn btn-primary btn-sm">
            ⬅️ Back to Listings
          </button>
        </Link>
      </div>
    </main>
  );
}
