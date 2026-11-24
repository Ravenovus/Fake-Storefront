import { useOutletContext } from "react-router";
import { useProducts } from "../../hooks/useProducts";
import { ProductCard } from "../../components/ProductCard/ProductCard";

export const Shop = () =>{
    const {products, loading, error } = useProducts();
    const {addToCart} = useOutletContext();

    return(
        <section class="flex flex-col items-center">
            <h1>Shop</h1>
            { loading ? (
                <div>
                    <p>Loading Shop...</p>
                </div>
            ): error ?(
                <div>
                    <p>{error.message}</p>
                </div>
            ) : (
                <div>
                    <ul class="grid grid-cols-5 gap-2.5 place-items-center place-content-center">
                        {products.map((product)=>(
                            <li key={product.id}>
                                <ProductCard product={product} onAddToCart={addToCart}/>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    )
};

