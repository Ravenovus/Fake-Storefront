import { CartItemCard } from "../../components/CartItemCard/CartItemCard";
import { Link, useOutletContext } from "react-router";

export const Cart = () => {
    const{cart, updateQuantity, removeFromCart} = useOutletContext();
    const total = cart.reduce((total,item)=> total + item.quantity * item.price, 0,);

    return(
        <section class="max-w-4xl mx-auto">
            <h1 class="mb-6 pt-5 text-6xl font-bold">Your Cart:</h1>
            {cart.length === 0 ?(
                <>
                <div class="grid justify-items-center gap-5 p-[3rem_1rem] text-center bg-white border rounded shadow-2xl">
                    <p>Your cart is empty</p>
                    <Link class="Button border rounded p-1 bg-cyan-500 hover:bg-cyan-700 w-3xs mx-auto" to="/shop">Go shopping</Link>
                </div>
                </>
            ):(
                <>
                <ul class="grid gap-5 list-none m-0 p-0">
                    {cart.map((item)=>(
                        <li key={item.id}>
                            <CartItemCard item={item} onQuantityChange={updateQuantity} onRemove={removeFromCart}/>
                        </li>
                    ))}
                </ul>
                <div class="flex flex-wrap items-center justify-end gap-5 mt-6 p-5 bg-white border rounded shadow-2xl">
                    <p class="text-2xl font-bold">Total: {total}</p>
                </div>
                </>
            )}
        </section>
    );
};

