import { useOutletContext } from "react-router";
import { useProducts } from "../../hooks/useProducts";

export const Shop = () =>{
    const {products, loading, error } = useProducts();

    return(
        <section>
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
                    <ul class="grid">
                        {products.map((product)=>(
                            <li key={product.id}>
                                {product.title}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    )
};

