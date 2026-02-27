import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./cartIcon.css";

function CartIcon() {
  const items = useSelector(state => state.cart.items);
  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <Link to="/cart" className="cart-fab">
      
       <svg
       viewBox="0 0 24 24"
       fill="none"
       stroke="currentColor"
       strokeWidth={1.6}
       >
     
    <path d="M6 7h15l-2 9H8L6 7Z" />
    <path d="M6 7L5 4H2" />
    <circle cx="9" cy="20" r="1" />
    <circle cx="18" cy="20" r="1" />
  </svg>

 
      {totalQty > 0 && (
        <span className="cartBadge">{totalQty}</span>
      )}
    </Link>
  );
}

export default CartIcon;