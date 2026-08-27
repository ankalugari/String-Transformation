import { useState } from "react";

function String(){

    const[text,setText]=useState("");
    const[transformedText,setTransformedText]=useState("");

    function lowerCase(){
        setTransformedText(text.toLowerCase());
    }
    
    function upperCase(){
        setTransformedText(text.toUpperCase());
    }

    function trimText(){
        setTransformedText(text.trim());
    }

    function camelCase(){
        const words=text.trim().split(/\s+/);
        const result=words[0].toLowerCase()+words.slice(1).map(word=>word[0].toUpperCase()+word.slice(1).toLowerCase()).join("");
        setTransformedText(result);
    }

    function pascalCase(){
        const words=text.trim().split(/\s+/);
        const result=words[0].toLowerCase()+words.slice(1).map(word=>word[0].toUpperCase()+word.slice(1).toLowerCase()).join("");
        setTransformedText(result);
    }

    function snakeCase(){
        const result=text.trim().toLowerCase().split(/\s+/).join("_");
        setTransformedText(result);
    }

    function kebabCase(){
        const result=text.trim().toLowerCase().split(/\s+/).join("-");
        setTransformedText(result);
    }

    return(
        <div className="min-h-screen bg-white">
            <h1 className="text-3xl text-center py-6 font-bold shadow-lg">String transformers</h1>
            <textarea className="border w-100 h-20 ml-140 mt-5"></textarea>
            <div className="grid grid-cols-3 justify-center gap-2 w-100 ml-140 mt-4">
                <button onClick={lowerCase} className="border bg-gray-200 h-7">Lower Case</button>
                <button onClick={upperCase} className="border bg-gray-200 h-7">Upper Case</button>
                <button onClick={camelCase} className="border bg-gray-200 h-7">Camel Case</button>
                <button onClick={pascalCase} className="border bg-gray-200 h-7">Pascal Case</button>
                <button onClick={snakeCase} className="border bg-gray-200 h-7">Snake Case</button>
                <button onClick={kebabCase} className="border bg-gray-200 h-7">Kebab Case</button>
                <button onClick={trimText} className="border bg-gray-200 h-7">Trim</button>
            </div>
            <h3 className="text-center mt-5 font-bold">Transformed String:</h3>
            <p className="text-center mt-4">{transformedText}</p>
        </div>
    )
}
export default String;