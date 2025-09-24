import Link from "next/link";

interface PropertyCardProps {
  id: string;         // For linking to property details
  title: string;
  location: string;
  price: string;
  imageUrl: string;
}

export default function PropertyCard({ id, title, location, price, imageUrl }: PropertyCardProps) {
  return (
    <div className="property-card">
      {/* Property Image */}
      <img
        src={imageUrl}
        alt={title}
        className="property-image"
      />

      {/* Card Body */}
      <div className="property-details">
        <h3 className="property-title">{title}</h3>
        <p className="property-location"><i className="fas fa-map-marker-alt"></i> {location}</p>
        <p className="text-blue-600 font-bold mt-2">{price}</p>

        {/* View Details Button */}
        <Link
          href={`/${id}`}
          className="inline-block mt-4 px-4 py-2 bg-blue-600 text-blue-950 rounded-lg hover:bg-black transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
