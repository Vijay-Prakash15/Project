import Hero from "../components/Layout/Hero";
import FeatureCollection from "../components/Products/FeatureCollection";
import FeatureSection from "../components/Products/FeatureSection";
import GenderCollections from "../components/Products/GenderCollections";
import NewArrivals from "../components/Products/NewArrivals";
import ProductDetails from "../components/Products/ProductDetails";
import ProductGrid from "../components/Products/ProductGrid";
const placeholderProducts = [
  {
    _id : 1,
    name : "Product 1",
    price : "100",
    images : [{url: "https://picsum.photos/500/500?random=1"}]
  },
  {
    _id : 2,
    name : "Product 2",
    price : "125",
    images: [{url: "https://picsum.photos/400/300"}]
  },
  {
    _id : 3,
    name : "Product 3",
    price : "189",
    images : [{url: "https://picsum.photos/500/500?random=3"}]
  },
  {
    _id : 4,
    name : "Product 4",
    price : "187",
    images : [{url: "https://picsum.photos/500/500?random=4"}]
  },
  {
    _id : 5,
    name : "Product 5",
    price : "100",
    images : [{url: "https://picsum.photos/500/500?random=13"}]
  },
  {
    _id : 6,
    name : "Product 6",
    price : "125",
    images: [{url: "https://picsum.photos/500/500?random=19"}]
  },
  {
    _id : 7,
    name : "Product 7",
    price : "189",
    images : [{url: "https://picsum.photos/500/500?random=32"}]
  },
  {
    _id : 8,
    name : "Product 8",
    price : "187",
    images : [{url: "https://picsum.photos/500/500?random=43"}]
  },
]

const Home = () => {
  return (
    <div>
      <Hero />
      <GenderCollections />
      <NewArrivals />

      {/* Best Seller */}
      <h2 className="text-3xl text-center font-bold mb-4">Best Seller</h2>
      <ProductDetails />
      <div className="container mx-auto">
        <h2 className="text-3xl text-center font-bold mb-4">
          Top Wears for Women
        </h2>
        <ProductGrid products={placeholderProducts} />
      </div>
      <FeatureCollection/>
      <FeatureSection />
    </div>
  );
};

export default Home;
