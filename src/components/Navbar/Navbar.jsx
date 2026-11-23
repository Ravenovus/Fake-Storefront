import { NavLink } from "react-router"

export const Navbar = ({cartCount}) =>{
    return(
        <nav>
            <div class="bg-cyan-800 text-xl font-bold flex p-2.5 justify-between ">
                <NavLink to="/">
                Fake<span>Store</span>
                </NavLink>
                <ul class="text-white flex flex-row gap-2">
                    <li>
                        <NavLink to="/">
                        Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/shop">
                        Shop
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/cart">
                        Cart <span>{cartCount}</span>
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

