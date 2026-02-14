import { FaShoppingCart } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const cart = useSelector((state) => state.cart);

  return (
    <div className="bg-slate-900">
      <div className="flex flex-row justify-between items-center bg-slate-900 h-20 max-w-6xl mx-auto">
        <NavLink to="/">
          <img
            src="https://codehelp-shopping-cart.netlify.app/logo.png"
            className="h-14"
            alt="Logo"
          ></img>
        </NavLink>
        <div className="flex flex-row list-none items-center space-x-6 mr-5 text-slate-100 -tracking-tighterr font-medium">
          <NavLink to="/">
            <p className="cursor-pointer hover:text-green-400 transition duration-300 ease-in">
              Home
            </p>
          </NavLink>
          <NavLink to="/cart">
            <div className="relative">
              <FaShoppingCart className="text-2xl cursor-pointer hover:text-green-400 transition transform duration-200" />
              {cart.length > 0 && (
                <div className="absolute bg-green-600 text-xs w-5 h-5 flex justify-center items-center animate-bounce -top-1 -right-2 rounded-full text-white">
                  {cart.length}
                </div>
              )}
            </div>
          </NavLink>
        </div>
      </div>
    </div>
  );
}
export default Navbar;
