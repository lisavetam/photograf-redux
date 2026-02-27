import { useDispatch } from "react-redux";
import { addToCart } from "./store/cartSlice";

function Catalog ({anyshop}) {
 const dispatch = useDispatch();
return(

<div className="products">

{anyshop.map((element => {
   
const {id,name, price,size, image} = element;


return (

<div className="product-card" key={id}>

<img src={image} width="400px" height="320px" alt="Plakat"/>
<h3>{name}</h3>

 <h4>{size}cm</h4>                 
<h4> {price} FR</h4>

  <button
  onClick={() =>
    dispatch(addToCart({ id, name, price, image }))
  }
>
  Add to cart
</button>
</div>


)

}))}

 </div>

 )

}

export default Catalog;

