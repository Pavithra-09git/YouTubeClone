const micBtn=documen.getElementById("mic-div")
const micPara=document.getElementById("mic-para")

micBtn.addEventListener('mouseover', function() {
     console.log('Hovered!');

  micPara.style.display = 'block';
});

micBtn.addEventListener('mouseout',function() {
  micPara.style.display = 'none';
});