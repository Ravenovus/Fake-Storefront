import { describe, test, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import userEvent from "@testing-library/user-event";
import { QuantityInput } from "./QuantityInput";

describe("QuantityInput component", () => {
  test("QuantityInput renders", () => {
    const { container } = render(
      <QuantityInput value={1} onChange={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });

  test("clicking + button increases value and calls onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<QuantityInput value={1} onChange={onChange} />);
    const button = screen.getByRole("button", { name: /Increase Count/i });
    await user.click(button);

    expect(onChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalledWith(2);
  });

  test("clicking - button decreases value and calls onChange", async () =>{
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<QuantityInput value ={12} onChange={onChange}/>);
    const button = screen.getByRole("button", {name: /Decrease Count/i});
    await user.click(button);

    expect(onChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalledWith(11);
  });

  test("clicking - when value is 1 does not lower it further nor calls onChange", async ()=>{
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<QuantityInput value={1} onChange={onChange} />);
    const button = screen.getByRole("button", {name: /Decrease Count/i});
    await user.click(button);

    expect(onChange).not.toHaveBeenCalled();
    expect(button).toBeDisabled();
  });

  test("inserting quantity manually triggers onChange",()=>{
    const onChange = vi.fn();
    render(<QuantityInput value={1} onChange={onChange}/>);
    const input = screen.getByRole("spinbutton");
    fireEvent.change(input,{target:{value: "13"}});

    expect(onChange).toHaveBeenCalledWith(13);
  });

  test("inserting non-numerics manually doesnt update the count", ()=>{
    const onChange = vi.fn();
    render(<QuantityInput value={1} onChange={onChange}/>);
    const input = screen.getByRole("spinbutton");
    fireEvent.change(input,{target:{value:"asjdak"}});
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.blur(input);
    expect(input).toHaveValue(1);
  });

  test("inserting 0 manually doesnt update the count",()=>{
    const onChange = vi.fn();
    render(<QuantityInput value={1} onChange={onChange}/>);
    const input = screen.getByRole("spinbutton");
    fireEvent.change(input,{target:{value:"0"}});
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.blur(input);
    expect(input).toHaveValue(1);
  });

  function Wrapper(){
    const[quantity, setQuantity] = useState(1);
    return <QuantityInput value ={quantity} onChange={setQuantity}/>;
  }
  test("inserting a number manually and using + to increase it further", async()=>{
    const user = userEvent.setup();
    render(<Wrapper/>);
    const input = screen.getByRole("spinbutton");
    await user.click(input);
    fireEvent.change(input, {target: {value:"10"}});
    await user.click(screen.getByRole("button", { name: /Increase Count/i }));
    expect(input).toHaveValue(11);
  });
});