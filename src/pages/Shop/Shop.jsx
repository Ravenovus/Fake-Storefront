import { useOutletContext } from "react-router";
import { useProducts } from "../../hooks/useProducts";
import { ProductCard } from "../../components/ProductCard/ProductCard";

export const Shop = () =>{
    const {products, loading, error } = useProducts();
    const {addToCart} = useOutletContext();

    return(
        <section class="flex flex-col items-center gap-5">
            <h1 class="text-6xl font-bold text-olive-300 drop-shadow-[0_1.2px_2px_rgba(1,1,1,1)]">Store</h1>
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
                    <ul class="grid grid-cols-2 md:grid-cols-5 gap-5 m-0 px-15 list-none">
                        {products.map((product)=>(
                            <li class="flex" key={product.id}>
                                <ProductCard product={product} onAddToCart={addToCart}/>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    )
};

