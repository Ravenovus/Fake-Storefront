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
        <div>
            <button onClick={() => onChange(value -1)} disabled={value<=1} aria-label="Decrease Count"> - </button>
            <input type="number" min="1" value={draft ?? value} onChange={handleInputString} onBlur={()=> setDraft(null)} aria-label="Count"
            class="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
            <button onClick={()=>onChange(value +1)} aria-label="Increase Count"> + </button>
        </div>
    )

}