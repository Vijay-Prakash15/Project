import { Link } from "react-router-dom";
import { HiOutlineUser, HiOutlineShoppingBag, HiBars3BottomRight } from "react-icons/hi2";


const Navbar = () => {
  return (
    <>
      <nav className="container mx-auto flex items-center justify-between py-4 px-6 border-t-4 border-red-600">
        {/* Logo */}
        <div>
          <Link to="/" className="text-2xl font-medium">Rebbit</Link>
        </div>

        {/* Navigation links */}
        <div className="hidden md:flex space-x-6">
          <Link to="/men" className="text-gray-700 hover:text-black text-sm font-medium uppercase">Men</Link>
          <Link to="/women" className="text-gray-700 hover:text-black text-sm font-medium uppercase">Women</Link>
          <Link to="/top-wear" className="text-gray-700 hover:text-black text-sm font-medium uppercase">Top Wear</Link>
          <Link to="/bottom-wear" className="text-gray-700 hover:text-black text-sm font-medium uppercase">Bottom Wear</Link>
        </div>
        {/* right - icons */}
        <div className="flex items-center space-x-4">
            <Link to="/profile" className="hover:text-black">
                <HiOutlineUser className="h-6 w-6 text-gray-700" />
            </Link>
            <button className="relative hover:text-black">
                <HiOutlineShoppingBag className="h-6 w-6 text-gray-700" />
                <span className="absolute -top-1 -right-2 bg-rabbit-red text-white text-xs rounded-full px-2 py-0.5">
                    4
                </span>
            </button>
            {/* Search */}


            <button className="md:hidden">
                <HiBars3BottomRight className="h-6 w-6 text-gray-700" />
            </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
