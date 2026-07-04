const textarea = document.querySelector(".textarea");
const wordcounter = document.querySelector(".word-counter");
const charcounter = document.querySelector(".char-counter")
const twittercounter = document.querySelector(".twitter-counter")
const facebookcounter = document.querySelector(".facebook-counter")

function inputhandler(){
    if(textarea.value.includes('<script>')){
        alert("wrong input !");
        textarea.value=textarea.value.replace("<script>","");
    }
    charcounter.textContent=textarea.value.length;
    twittercounter.textContent=280-charcounter.textContent;
    facebookcounter.textContent=2200-charcounter.textContent;
    if(textarea.value.length===0){
        wordcounter.textContent=0;
        return;
    }
    wordcounter.textContent=textarea.value.split(" ").length+textarea.value.split("\n").length-1
}
textarea.addEventListener("input",inputhandler);











