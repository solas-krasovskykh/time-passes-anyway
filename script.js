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
    var meltedObjCount = 0;
    var allImpermanentElements = document.getElementsByClassName("impermanent");
    var impermanentCount = allImpermanentElements.length

    for(let i = 0; i < impermanentCount; i++) {
      allImpermanentElements[i].addEventListener("click", function meltObject() {
        allImpermanentElements[i].classList.add("melting");
        allImpermanentElements[i].removeEventListener("click", meltObject);
        document.getElementById('distortion-animation').beginElement();

        console.log("Clicked index: " + i);
        meltedObjCount++;
        console.log(meltedObjCount);

        if (impermanentCount <= meltedObjCount)
          meditation();
        //impermanentLeftCount =  //potential for improvement in code versatility 
      })
    }

    //while (document.getElementsByClassName("impermanent") == True) {}
})

styles = document.styleSheets[0].cssRules;
console.log(styles);

function meditation() {
  document.body.style.animationPlayState = "running";
  //console.log(document.styleSheets.);
  setTimeout(() => {
      document.body.innerHTML = "";
  }, document.body.style.animationDuration);
}