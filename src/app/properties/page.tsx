import PropertyCard from "@component/PropertyCard";
import Navbar from "@component/Navbar";


// Import your properties array (or define directly)
export const properties = [
  {
    id: "1",
    title: "Luxury Villa",
    location: "Los Angeles, CA",
    price: "$1,200,000",
    imageUrl: "/assets/exterior/house1.webp",
  },
  {
    id: "2",
    title: "Modern Apartment",
    location: "New York, NY",
    price: "$850,000",
    imageUrl: "/assets/exterior/house2.webp",
  },
  {
    id: "3",
    title: "Cozy Cottage",
    location: "Portland, OR",
    price: "$450,000",
    imageUrl: "/assets/exterior/house3.webp",
  },
  {
    id: "4",
    title: "Beachfront Condo",
    location: "Miami, FL",
    price: "$900,000",
    imageUrl: "/assets/exterior/house5.webp",
  },
  {
    id: "5",
    title: "Urban Loft",
    location: "Chicago, IL",
    price: "$700,000",
    imageUrl: "/assets/exterior/house6.avif",
  },
  {
    id: "6",
    title: "Suburban House",
    location: "Dallas, TX",
    price: "$650,000",
    imageUrl: "/assets/exterior/house1.webp",
  },
  {
    id: "7",
    title: "Penthouse Suite",
    location: "San Francisco, CA",
    price: "$2,500,000",
    imageUrl: "/assets/exterior/house7.avif",
  },
  {
    id: "8",
    title: "Mountain Cabin",
    location: "Aspen, CO",
    price: "$1,100,000",
    imageUrl: "/assets/exterior/house2.webp",
  },
  {
    id: "9",
    title: "Ranch Estate",
    location: "Austin, TX",
    price: "$1,400,000",
    imageUrl: "/assets/exterior/house5.webp",
  },
  {
    id: "10",
    title: "Historic Mansion",
    location: "Boston, MA",
    price: "$3,000,000",
    imageUrl: "/assets/exterior/house3.webp",
  },
];

export default function PropertiesPage() {
  return (
    <>
    <Navbar/>
  <main className="relative bg-cover bg-center min-h-screen pt-20" style={{ backgroundImage: "url('/assets/background/listising.webp')" }}>
  
  


  {/* Hero Section */}
  <section className="relative ">
    <div className="absolute inset-0 bg-black/50 pointer-events-none"></div>
    <div className="relative z-10 text-center py-24 text-white">
      <h1 className="text-4xl md:text-6xl font-bold">Available Properties</h1>
      <p className="mt-4 text-3xl md:text-2xl">Find your dream home</p>
    </div>
  </section>

  {/* Property Cards */}
  <section className="py-12 bg-gray-100">
    <div className="  max-w-7xl mx-auto px-6 grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          id={property.id}
          title={property.title}
          location={property.location}
          price={property.price}
          imageUrl={property.imageUrl}
        />
      ))}
    </div>
  </section>
</main>

</>
  );
}
