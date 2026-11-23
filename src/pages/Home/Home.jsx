import { Link } from "react-router";

export const Home = () => {
    return(
        <div>
            <header>
                <h1>
                    Fake<span>Store</span>
                </h1>
                <p>The best store to buy nothing in.</p>
                <p>
                    Browse clothing, jewellry and electronics, fill
                    your cart, and do nothing with it because its all
                    for practice!
                </p>
                <Link class="Button" to="shop">Go to Shop</Link>

            </header>

            <section>
                <h2>Why shop?</h2>
                <ul>
                    <li>
                        Free shipping because theres nothing to ship
                    </li>
                    <li>
                        Entirely free service
                    </li>
                    <li>
                        Personalized customer support provided by yourself via browser devtools.
                    </li>
                </ul>
            </section>
        </div>
    );

};


