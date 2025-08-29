 let textInput = document.getElementById('textInput');
    let alphaCount = document.getElementById('alphaCount');

    textInput.addEventListener('input', () => {
      let text = textInput.value;
 
      let letters = text.match(/[a-zA-Z]/g);
      let count = letters ? letters.length : 0;
      alphaCount.textContent = count;
    });


    