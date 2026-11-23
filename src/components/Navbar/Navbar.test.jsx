import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Navbar } from "./Navbar";
import { MemoryRouter } from "react-router";

describe("Navbar Component", ()=>{
    test("Navbar renders and matches snapshot", ()=>{
        const{container} = render(
            <MemoryRouter>
                <Navbar cartCount={12}/>
            </MemoryRouter>
        );
        expect(container).toMatchSnapshot();
    });

    test("Shows cartCount", ()=>{
        render(
            <MemoryRouter>
                <Navbar cartCount={12}/>
            </MemoryRouter>
        );
        expect(
            screen.getByRole("link", {name: /cart 12/i}),).toBeInTheDocument();
    });
})