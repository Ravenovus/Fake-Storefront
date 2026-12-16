import { NavLink } from "react-router"

export const Navbar = ({cartCount}) =>{
    return(
        <nav>
            <div class="bg-cyan-800 text-xl font-bold flex p-2.5 justify-between px-15 ">
                <NavLink to="/">
                Fake<span class="font-bold text-olive-300 drop-shadow-[0_1.2px_2px_rgba(1,1,1,1)]">Store</span>
                </NavLink>
                <ul class="font-bold text-olive-300 drop-shadow-[0_1.2px_2px_rgba(1,1,1,1)] flex flex-row gap-5">
                    <li class="hover:bg-cyan-950 hover:border hover:border-olive-300 hover:rounded hover:-my-0.5">
                        <NavLink to="/">
                        Home
                        </NavLink>
                    </li>
                    <li class="hover:bg-cyan-950 hover:border hover:border-olive-300 hover:rounded hover:-my-0.5 hover:-ml-0.5">
                        <NavLink to="/shop">
                        Shop
                        </NavLink>
                    </li>
                    <li class="hover:bg-cyan-950 hover:border hover:border-olive-300 hover:rounded hover:-my-0.5 hover:-ml-0.5">
                        <NavLink to="/cart">
                        Cart <span>{cartCount}</span>
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

