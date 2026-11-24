import { QuantityInput } from "../QuantityInput/QuantityInput";

export const CartItemCard = ({item, onQuantityChange, onRemove}) =>{
    return(
        <article>
            <img src={item.image} alt={item.title} />
            <div>
                <h2>{item.title}</h2>
                <p>{item.price} each</p>
            </div>
            <div>
                <QuantityInput value={item.quantity} onChange={(quantity)=> onQuantityChange(item.id, quantity)}/>
            </div>
            <p>{(item.price*item.quantity)}</p>
            <button onClick={()=>onRemove(item.id)} aria-label={`remove ${item.title}`}>Remove</button>
        </article>
    )
}