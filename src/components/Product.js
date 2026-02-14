import { useDispatch } from "react-redux";
import { addItem, removeItem } from "../redux/slices/CartSlice";
import { useSelector } from "react-redux";

function Product(props) {
  const { title, description, image, price, id } = props.productDetails;
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  const isInCart = cart.some((item) => item.id === id);

  return (
    <div className="group hover:scale-110 transition duration-300 ease-in flex flex-col items-center justify-between shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] hover:shadow-[0px_0px_95px_53px_#00000024] gap-3 p-4 mt-10 ml-5  rounded-xl">
      <h1 className="truncate w-40 mt-1 text-gray-700 font-semibold text-lg  text-left">
        {title}
      </h1>
      <div className="">
        <h1 className="w-40 text-gray-400 font-normal text-[10px] text-left">
          {description.substring(0, 50)}...
        </h1>
      </div>
      <div className="h-[180px]">
        <img
          loading="lazy"
          src={image}
          alt={title}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex items-center justify-between w-full mt-5">
        <p className="text-green-600 font-semibold">${price}</p>
        {isInCart ? (
          <button
            onClick={() => dispatch(removeItem(id))}
            className="group-hover:bg-gray-700 group-hover:text-white transition duration-300 ease-in text-gray-700 border-2 border-gray-700 rounded-full font-semibold p-1 px-3 text-[12px] uppercase tracking-wide"
          >
            REMOVE ITEM
          </button>
        ) : (
          <button
            onClick={() => dispatch(addItem(props.productDetails))}
            className="group-hover:bg-gray-700 group-hover:text-white transition duration-300 ease-in text-gray-700 border-2 border-gray-700 rounded-full font-semibold p-1 px-3 text-[12px] uppercase tracking-wide"
          >
            ADD TO CART
          </button>
        )}
      </div>
    </div>
  );
}

export default Product;
