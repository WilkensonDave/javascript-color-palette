"use strict"

const paletteContainer = document.querySelector(".palette-container");
const allColors = document.querySelectorAll(".color");
const allHexValues = document.querySelectorAll(".hex-value");
const generateBtn = document.getElementById("generate-btn");

generateBtn.addEventListener("click", generateColors);

paletteContainer.addEventListener("click", function(e){
    if(e.target.classList.contains("color")){
        const hexValueText = e.target.nextElementSibling.querySelector(".hex-value");
        navigator.clipboard.writeText(hexValueText.textContent).then(() =>
            showMessageSuccess(e.target.nextElementSibling.querySelector(".copy-btn")))
        .catch((error)=> alert(`${error}`))

    }else if(e.target.classList.contains("copy-btn")){
        const textHexVal = e.target.previousElementSibling.textContent;
        navigator.clipboard.writeText(textHexVal).then(() =>
            showMessageSuccess(e.target))
        .catch((error) => alert(`${error}`));
    }
});


function generateColors(){
    const colors = []
    for(let i =0; i < 5; i++){
        colors.push(generatePalette());
    }
    updateColorPalette(colors)
}

function generatePalette(){
    const hexColor = "0123456789ABCDEF"
    let hexValue = "#";
    for(let i = 0; i < 6; i++){
        const randomIndex = hexColor[
        Math.floor(Math.random() * hexColor.length)];
        hexValue += randomIndex;
    }
    return hexValue;
}

function updateColorPalette(items){
    items.forEach((color, index) =>{
        allColors[index].style.backgroundColor = color;
        allHexValues[index].textContent = color;
    });
}

function showMessageSuccess(btn){
    btn.classList.remove("far", "fa-copy");
    btn.classList.add("fas", "fa-check");
    btn.style.color = "#48bb78";

    setTimeout(()=>{
        btn.classList.add("far", "fa-copy");
        btn.classList.remove("fas", "fa-check");
        btn.style.color = "";
    }, 1500)
}

