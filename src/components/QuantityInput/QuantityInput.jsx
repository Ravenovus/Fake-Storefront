import { useState } from "react";

export const QuantityInput = ({value, onChange}) => {
    const [draft, setDraft] = useState(null);

    const handleInputString = (e) =>{
        setDraft(e.target.value);
        const number = Number(e.target.value);
        
        if(Number.isInteger(number) && number >= 1){
            onChange(number);
        }
    };

    return(
        <div class="flex items-center justify-center gap-5">
            <button onClick={() => onChange(value -1)} disabled={value<=1} aria-label="Decrease Count"
            class= "m-1 bg-red-600 text-white w-8 border border-black rounded hover:bg-red-800 active:border-cyan-300"> - </button>
            <input type="number" min="1" value={draft ?? value} onChange={handleInputString} onBlur={()=> setDraft(null)} aria-label="Count"
            class="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-center
            w-20 border-solid border border-black bg-olive-300 rounded-2xl" />
            <button onClick={()=>onChange(value +1)} aria-label="Increase Count"
            class= "m-1 bg-green-500 text-white w-8 border border-black rounded hover:bg-green-600 active:border-cyan-300"> + </button>
        </div>
    )

}