import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-6 shadow-lg flex justify-between items-center">
      <h1 className="font-bold text-2xl">HealthCare</h1>
      <div className="space-x-8">
        <Link to="/" className="hover:text-gray-200 text-lg">Home</Link>
        <Link to="/about" className="hover:text-gray-200 text-lg">About Us</Link>
        <Link to="/services" className="hover:text-gray-200 text-lg">Services</Link>
         <Link to="/testimonials" className="hover:text-gray-200 text-lg">Testimonials</Link>
        <Link to="/contact" className="hover:text-gray-200 text-lg">Contact Us</Link>

      </div>
    </nav>
  );
};

export default Navbar;