import { useState } from 'react'
import { Navbar } from './components/Navbar/Navbar';
import { Outlet } from 'react-router';

const App = () => {
  const [cart, setCart] = useState([]);
  const cartCount = cart.reduce((total,item)=>total+item.quantity,0);
  const addToCart= (product,quantity) =>{
    const alreadyInCart = cart.some((item)=>item.id === product.id);

    if(alreadyInCart){
      setCart(
        cart.map((item)=>
        item.id === product.id ? {...item, quantity:item.quantity + quantity} : item,
      ),
      );
    } else {
      setCart([...cart, {...product, quantity}]);
    }
  };

  const updateQuantity = (id, quantity) => {
    setCart(cart.map((item)=> item.id===id ? {
      ...item,quantity:quantity} : item)
    );
  };

  const removeFromCart = (id) =>{
    setCart(cart.filter((item) => item.id !== id))
  };

  return (
    <>
    <div class="h-screen">
      <Navbar cartCount={cartCount}></Navbar>
      <main class="pb-10 bg-olive-100 min-h-[90%]">
        <Outlet context={{cart, addToCart, updateQuantity, removeFromCart}}/>
      </main>
        <footer class="fixed bottom-0 pl-[38%] bg-cyan-800 text-base font-medium flex p-1 w-full text-white text-center">
          <p>
            Product data from{" "}
            <a href="https://fakestoreapi.com/" class="text-green-300 font-semibold">FakeStore API</a>. Built by
            Ravenovus
          </p>
      </footer>
    </div>
    </>
  );
};

export { App };
