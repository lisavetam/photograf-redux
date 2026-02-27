
import { useSelector } from "react-redux";

export default function CartButton({ onClick }) {
  const count = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.qty, 0)
  );

  return (
    <button onClick={onClick} style={{ position: "relative" }}>
      Cart
      {count > 0 && (
        <span
          style={{
            marginLeft: 8,
            padding: "2px 6px",
            borderRadius: 10,
            fontSize: 12,
            border: "1px solid currentColor",
          }}
        >
          {count}
        </span>
      )}
    </button>
  );
}
