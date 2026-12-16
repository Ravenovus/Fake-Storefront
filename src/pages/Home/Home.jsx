import { Link } from "react-router";

export const Home = () => {
    return(
        <div class="flex flex-col items-center">
            <header class="grid items-center gap-5 text-center max-w-2xl pb-10">
                <h1 class="text-5xl font-bold text-center pt-10">
                    Fake<span class="font-bold text-olive-300 drop-shadow-[0_1.2px_2px_rgba(1,1,1,1)]">Store</span>
                </h1>
                <p class="text-xl text-center">The best store to buy nothing in.</p>
                <p>
                    Browse clothing, jewellry and electronics, fill
                    your cart, and do nothing with it because its all
                    for practice!
                </p>
                <Link class="Button border rounded p-1 bg-cyan-500 hover:bg-cyan-700 w-3xs mx-auto" to="shop">Go to Shop</Link>

            </header>

            <section>
                <h2 class="text-xl text-center mb-5">Why shop?</h2>
                <ul class="grid grid-cols-5 list-none m-0 p-0 gap-2.5">
                    <li></li>
                    <li class="border rounded-2xl bg-white shadow-2xl p-5">
                        <span class="block text-xl font-bold">Free shipping:</span> Because theres nothing to ship
                    </li>
                    <li class="border rounded-2xl bg-white shadow-2xl p-5">
                        <span class="block text-xl font-bold">Entirely free service:</span> Could not pay even if you tried.
                    </li>
                    <li class="border rounded-2xl bg-white shadow-2xl p-5">
                        <span class="block text-xl font-bold">Personalized customer support:</span> provided by yourself via browser devtools.
                    </li>
                </ul>
            </section>
        </div>
    );

};


