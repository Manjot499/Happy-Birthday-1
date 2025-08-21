// confetti //

for(let i=0; i<50; i++){

    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    // to grenerate random number -> using Math.random //
    confetti.style.left=Math.random()*100 + "vw";
    confetti.style.backgroundColor=`hsl(${Math.random()*360},100%,70%)`;
    confetti.style.animationDuration=(Math.random()*2+2)+'s';
    document.body.appendChild(confetti);
}