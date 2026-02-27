import { useDispatch } from "react-redux";
import { addToCart } from "../../store/cartSlice";
import { list } from "../../list";

const Picture = () => {
  const dispatch = useDispatch(); 

  return (
    <div>
      {list.map((item) => (
        <div key={item.id}>
          <img src={item.image} width="200" alt={item.name} />
          <h3>{item.name}</h3>
          <p>{item.price} FR</p>

          <button
            onClick={() =>
              dispatch(
                addToCart({
                  id: item.id,
                  name: item.name,
                  price: item.price,
                  image: item.image,
                })
              )
            }
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Picture;