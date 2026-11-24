import { CartItemCard } from "../../components/CartItemCard/CartItemCard";
import { Link, useOutletContext } from "react-router";

export const Cart = () => {
    const{cart, updateQuantity, removeFromCart} = useOutletContext();
    const total = cart.reduce((total,item)=> total + item.quantity * item.price, 0,);

    return(
        <section>
            <h1>Your Cart</h1>
            {cart.length === 0 ?(
                <>
                <div>
                    <p>Your cart is empty</p>
                    <Link to="/shop">Go shopping</Link>
                </div>
                </>
            ):(
                <>
                <ul>
                    {cart.map((item)=>(
                        <li key={item.id}>
                            <CartItemCard item={item} onQuantityChange={updateQuantity} onRemove={removeFromCart}/>
                        </li>
                    ))}
                </ul>
                <div>
                    <p>Total: {total}</p>
                </div>
                </>
            )}
        </section>
    );
};

