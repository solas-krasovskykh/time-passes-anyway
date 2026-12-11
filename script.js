document.addEventListener("DOMContentLoaded", () => { 
    /* 
    document.getElementById("content-container").addEventListener("click", function(e) {
        if(e.target !== e.currentTarget) 
        {
            console.log("returning");
            return;
        }
        document.getElementById("content-container").classList.add("transparent-background");
        
    })
    */

    var impermanentElements = document.getElementsByClassName("impermanent");

    for(let i = 0; i < impermanentElements.length; i++) {
      impermanentElements[i].addEventListener("click", function() {
        console.log("Clicked index: " + i);
        impermanentElements[i].classList.add("melting");
        document.getElementById('distortion-animation').beginElement();
      })
    }

    //while (document.getElementsByClassName("impermanent") == True) {}
})

