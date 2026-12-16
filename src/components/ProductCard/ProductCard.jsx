import { useState } from "react";
import { QuantityInput } from "../QuantityInput/QuantityInput";

export const ProductCard = ({product, onAddToCart}) =>{
    const[quantity, setQuantity] = useState(1);

    return(
        <article class="border-2 rounded-md h-90 w-full flex flex-col items-center gap-1 p-3 bg-white">
            <img class="w-full h-40 p-4 object-contain rounded-xl bg-olive-300" src={product.image} alt={product.title} />
            <h2 class="text-base line-clamp-2 overflow-hidden min-h-12">{product.title}</h2>
            <p class="text-lg font-bold">{product.price}</p>
            <div class="flex flex-col items-center">
                <QuantityInput value={quantity} onChange={setQuantity}/>
                <button class="border rounded p-1 bg-cyan-500 hover:bg-cyan-700"
                type="button" onClick={()=>{
                    onAddToCart(product,quantity);
                    setQuantity(1);
                }}>Add To Cart</button>
            </div>
        </article>
    )
}