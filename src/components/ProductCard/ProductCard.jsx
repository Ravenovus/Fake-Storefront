import { useState } from "react";
import { QuantityInput } from "../QuantityInput/QuantityInput";

export const ProductCard = ({product, onAddToCart}) =>{
    const[quantity, setQuantity] = useState(1);

    return(
        <article class="border-2 rounded-md h-90 w-70">
            <img class="w-full h-48 p-4 object-contain rounded-xl" src={product.image} alt={product.title} />
            <h2>{product.title}</h2>
            <p>{product.price}</p>
            <div>
                <QuantityInput value={quantity} onChange={setQuantity}/>
                <button type="button" onClick={()=>{
                    onAddToCart(product,quantity);
                    setQuantity(1);
                }}>Add To Cart</button>
            </div>
        </article>
    )
}