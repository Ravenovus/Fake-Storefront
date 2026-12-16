import { QuantityInput } from "../QuantityInput/QuantityInput";

export const CartItemCard = ({item, onQuantityChange, onRemove}) =>{
    return(
        <article class="grid grid-cols-[5rem_auto_2fr_auto_5rem] items-center gap-[0.75rem_1rem] p-4 border rounded shadow-2xl bg-white ">
            <img class="col-start-1w-20 h-20 object-contain p-2 rounded-xl" src={item.image} alt={item.title} />
            <div class="col-start-2 col-span-3 md:col-span-2 grid gap-1">
                <h2 class="text-base">{item.title}</h2>
                <p class="text-[0.9rem]">{item.price} each</p>
            </div>
            <div class="col-start-1 row-start-2 md:col-start-4 md:row-start-1  md:col-span-1 col-span-2">
                <QuantityInput value={item.quantity} onChange={(quantity)=> onQuantityChange(item.id, quantity)}/>
            </div>
            <p class="row-start-2 col-start-3 md:row-start-1 md:col-start-5">{(item.price*item.quantity)}</p>
            <button class="row-start-2 col-start-4 md:row-start-1 md:col-start-6 " 
            onClick={()=>onRemove(item.id)} aria-label={`remove ${item.title}`}>Remove</button>
        </article>
    )
}