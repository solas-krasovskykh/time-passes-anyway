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

    var timeout = 1500; // 1.5s timeout, change if melt animation timimg is changed 
    var meltingInProgress = false;

    for(let i = 0; i < impermanentCount; i++) {
      allImpermanentElements[i].addEventListener("click", function meltObject() {
        if (meltingInProgress)
          return;
        
        allImpermanentElements[i].classList.add("melting");
        allImpermanentElements[i].removeEventListener("click", meltObject);
        document.getElementById('distortion-animation').beginElement();

        console.log("Clicked index: " + i);
        meltedObjCount++;
        console.log(meltedObjCount);

        if (impermanentCount <= meltedObjCount)
          breathe();
        //impermanentLeftCount =  //potential for improvement in code versatility 

        meltingInProgress = true;

        setTimeout(() => {
          meltingInProgress = false;
        }, (timeout)); 
      })
    }

    
})

styles = document.styleSheets[0];
let animDuration = ""
animDuration = styles.cssRules[4].style.animationDuration //depends on the body animation styles location
              .slice(0, -1);
console.log(animDuration);

function breathe() {
  //document.body.style.animationPlayState = "running";
  styles.insertRule("#content-container {animation-play-state: running !important}");
  //console.log(document.styleSheets.);
   
  setTimeout(() => {
      wipeClean();
  }, (animDuration + "200")); 
}

function wipeClean() {
  document.body.innerHTML = '<div id="breathe-div"><video id="breathe-video" src="media/animation/anim-transparent-background.webm" autoplay loop></video></div><div id="breathe-text-div"><div></div><p>Hold</p><div></div><p>In</p><p>Breathe</p><p>Out</p><div></div><p>Hold</p><div></div></div>';
  styles.insertRule("body, #breathe-video {animation-play-state: running !important}");
}