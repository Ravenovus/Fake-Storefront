import { useState } from 'react'
import { Navbar } from './components/Navbar/Navbar';
import { Outlet } from 'react-router';

const App = () => {

  const cartCount = 0;

  return (
    <>
    <div>
      <Navbar cartCount={cartCount}></Navbar>
      <main>
        <Outlet />
      </main>
        <footer>
          <p>
            Product data from{" "}
            <a href="https://fakestoreapi.com/">FakeStore API</a>. Built by
            Ravenovus
          </p>
      </footer>
    </div>
    </>
  );
};

export { App };
