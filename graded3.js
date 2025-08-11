document.addEventListener("DOMContentLoaded", function(){
    var memeForm = document.getElementById("meme-form");
    var listGallery = document.querySelector(".gallery");

memeForm.addEventListener("submit", function(event){
     event.preventDefault();

    var memeLi = document.createElement('li');
    memeLi.classList.add("meme-img");
        var topText = document.getElementById("text-top");
        var urlInput = document.getElementById('uploaded-img').value,
        src =  urlInput,
        img = document.createElement('img');
        img.src = src;
    var topTextDiv = document.createElement('div');
    topTextDiv.classList.add("text", "top");
    topTextDiv.innerText = document.getElementById("text-top").value;
    var bottomTextDiv = document.createElement('div');
    bottomTextDiv.classList.add("text", "bottom");
    bottomTextDiv.innerText = document.getElementById("text-bottom").value;
    var removeDiv = document.createElement('div');
    removeDiv.classList.add("red-cross");
    removeDiv.innerText = "X";
    removeDiv.style.color = "red";
listGallery.appendChild(memeLi);
memeLi.appendChild(img);
memeLi.appendChild(topTextDiv);
memeLi.appendChild(bottomTextDiv);
memeLi.appendChild(removeDiv);
    memeForm.reset();
    });
function remove(event){
  event.target.parentNode.remove();
}


listGallery.addEventListener('click', remove, false);

});





const imageFileInput = document.querySelector('#imageFileInput');
const topTextInput= document.querySelector('#topTextInput');
const bottomTextInput = document.querySelector('#bottomTextInput');
const canvas = document.querySelector('#meme');

let image;
imageFileInput.addEventListener('change',() => {
const imageDataUrl = URL.createObjectURL(imageFileInput.files[0]);

image = new Image();
image.scr = imageDataUrl;

image.addEventListener('load', () =>{
    updateMemeCanvas(canvas,image, topTextInput,value,bottomTextInput,value);
}, {once:true});
});
topTextInput.addEventListener('change',() => {
    updateMemeCanvas(canvas, image, topTextInput, value, bottomTextInput,value);
}

function updateMemeCanvas(canvas,image,topText,bottomText)
{
     const ctx = canvas.getContext('2d');
     const width = image.width;
     const height = image.height;
     const fontSize = Math.floor(width/10);
     const yoffset = height / 25; 

     //update canvas backgroun//
     canvas.width = width;
     canvas.height = height;
     ctx.drawImage(image,0,0);

     // prepare text//
     ctx.strokeStyle ="black";
     ctx.lineWidth = Math.floor(fontSize / 4); 
     ctx.fillStyle = 'white';
     ctx.lingAlign = 'center';
     ctx.lineJoin = 'round';
     ctx.font="${fontSize}px sans-serif";

     // add top text//
     ctx.textBaseline = 'top'; 
     ctx.strokeText(topText, width / 2, yoffset);
     ctx.fillText(topText,width / 2, yoffset);
     
     ctx.textBaseline = 'bottom'; 
     ctx.strokeText(bottomTextText, width / 2, height - yoffset);
     ctx.fillText(bottomText,width / 2, yoffset);//

     
}