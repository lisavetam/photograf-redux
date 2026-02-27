import { useDispatch, useSelector } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart } from "./store/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const totalQty =items.reduce((sum, item)=> sum +item.qty, 0);
  const totalPrice = items.reduce((sum, item) =>sum +item.price * item.qty, 0);

  

  if (items.length === 0) return <div style={{ marginTop: 20 }}>Cart is empty</div>;

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Cart</h3>

      {items.map((item) => (
        <div key={item.id} style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "center" }}>
          <img src={item.image} alt={item.name} width="80" />

          <div style={{ flex: 1 }}>
            <div><b>{item.name}</b></div>
            <div>{item.price} FR</div>
          </div>

          <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
          <div>{item.qty}</div>
          <button onClick={() => dispatch(increaseQty(item.id))}>+</button>

          <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
        </div>
      ))}
<hr/>

      <div style= {{textAlign :"right" }}>
        <div>
            Items: 
            <b>{totalQty}</b>
            </div>
            <div style={{marginTop:6}}>
        Total: <b>{totalPrice.toFixed(2)} FR</b>
     </div> 
    </div>
     </div>
  );
}

