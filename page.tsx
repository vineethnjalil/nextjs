import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";

export default function LandingPage() {
  const featuredProperties = [
    {
      id: 1,
      title: "Modern Luxury Villa",
      location: "Beverly Hills, CA",
      price: 2500000,
      bedrooms: 4,
      bathrooms: 3,
      sqft: 3500,
      image:
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&h=600&fit=crop",
    },
    {
      id: 2,
      title: "Cozy Family Home",
      location: "Seattle, WA",
      price: 850000,
      bedrooms: 3,
      bathrooms: 2,
      sqft: 2200,
      image:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
    },
    {
      id: 3,
      title: "Downtown Penthouse",
      location: "New York, NY",
      price: 3200000,
      bedrooms: 3,
      bathrooms: 2,
      sqft: 2800,
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
    },
    {
      id: 7,
      title: "Luxury Dubai Marina Apartment",
      location: "Dubai, UAE",
      price: 3500000,
      bedrooms: 3,
      bathrooms: 3,
      sqft: 3200,
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-3 fw-bold mb-4">
                Find Your Dream Home Today
              </h1>
              <p className="lead mb-4">
                Discover thousands of premium properties. Your perfect home is
                just a click away.
              </p>
              <div className="d-flex gap-3">
                <Link href="/listings" className="btn btn-light btn-lg px-4">
                  Browse Properties
                </Link>
                <Link
                  href="/listings"
                  className="btn btn-outline-light btn-lg px-4"
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="text-center">
                <div className="bg-white bg-opacity-10 p-5 rounded-4">
                  <h3 className="mb-4">Search Properties</h3>
                  <form>
                    <div className="mb-3">
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Location"
                      />
                    </div>
                    <div className="row g-2 mb-3">
                      <div className="col-6">
                        <select className="form-select form-select-lg">
                          <option>Property Type</option>
                          <option>House</option>
                          <option>Apartment</option>
                          <option>Condo</option>
                        </select>
                      </div>
                      <div className="col-6">
                        <select className="form-select form-select-lg">
                          <option>Price Range</option>
                          <option>$0 - $500k</option>
                          <option>$500k - $1M</option>
                          <option>$1M+</option>
                        </select>
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="btn btn-light btn-lg w-100"
                    >
                      Search
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Featured Properties</h2>
            <p className="text-muted lead">
              Explore our handpicked selection of premium properties
            </p>
          </div>
          <div className="row g-4">
            {featuredProperties.map((property) => (
              <div key={property.id} className="col-md-4">
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link href="/listings" className="btn btn-primary btn-lg px-5">
              View All Properties
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4 text-center">
              <div className="feature-icon">🏠</div>
              <h4 className="fw-bold mb-3">Wide Selection</h4>
              <p className="text-muted">
                Browse through thousands of properties across the country
              </p>
            </div>
            <div className="col-md-4 text-center">
              <div className="feature-icon">🔍</div>
              <h4 className="fw-bold mb-3">Easy Search</h4>
              <p className="text-muted">
                Find exactly what you&apos;re looking for with our advanced
                filters
              </p>
            </div>
            <div className="col-md-4 text-center">
              <div className="feature-icon">💼</div>
              <h4 className="fw-bold mb-3">Expert Agents</h4>
              <p className="text-muted">
                Work with experienced real estate professionals
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
