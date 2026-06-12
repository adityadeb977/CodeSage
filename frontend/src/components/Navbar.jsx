import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex justify-between">

        <Link
          to="/"
          className="text-2xl font-bold"
        >
          CodeSage
        </Link>

        <Link
          to="/history"
          className="text-gray-300 hover:text-white"
        >
          History
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;