document.addEventListener("DOMContentLoaded', () => {
    const form = document.getElementById('meme-generator');
    const gallery = document.getElementById('Gallery');
    
    const loadMemes = () =>{
        const savedMemes = JSON.parse(localStorage.getItem('memes') || '[]');
        savedMemes.forEach (meme => addMemeToDOM (meme, false));

    };
    const addMemeToDOM = ({ imageFileInput, topTextInput,bottomTextInput}, save = true) =>{
        const meme = document.createElement('div');
        meme.classList.add('meme'); 
        const top = document.createElement('div');
        image.src = imageFileInput;
        const img = document.createElement('img');
        top.classList.add('meme-generator','top');
    }
    const savedMemes = () => {
        const memes = [] ;
        gallery.querySelectorAll('.meme').forEach(memeDiv => {
            meme.push({
                imageFileInput: memeDiv.querySelector('img').src,
                topTextInput: memeDiv.querySelector('top').innerText || '',
                bottomTextInput: memeDiv.querySelector('.bottom')?.innerText ||''

            });
        });
        localStorage.setItem('memes', JSON.stringify(memes)); 
    };
    form.addEventListener('submit') (e) => {
        e.preventDefault(); 
        const imageFileInput = document.getElementById('imageFileInput').value;
        const topTextInput = document.getElementById('topTextInput').value;
        const bottomTextInput = document.getElementById('bottomTextInput').value;
        addMemeToDOM({ imageFileInput, topTextInput,bottomTextInput}); 
        form.requestFullscreen();
    });
    const bottom = document.createElement('div');
    bottom.classList.add('meme-generator','bottom');
    bottom.innerText = bottomTextInput; 
    
    const deleteIcon = document.createElement('div');
    deleteIcon.classList.add('delete-icon');
    deleteIcon.innerHTML = "&times;";
    deleteIcon.addEventListener('click', () => {
        meme.remove () ; 
        savedMemes();
    });
    gallery.appendChild(meme);
    if(save) savedMemes();

    meme.appendChild(img);
    if (topTextInput) meme.appendChild(top);
    if (bottomTextInput) meme.appendChild(bottom);
    meme.appendChild(deleteIcon);


































