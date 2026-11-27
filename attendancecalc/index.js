function calculate(){
    let total=Number(document.getElementById("total").value);
    let absent=Number(document.getElementById("absent").value);
    let OAA=Number(document.getElementById("OAA").value);
    if(total<=0 ||absent<=0 ||absent>total){
        document.getElementById("result").innerText=
        "please enter a valid number";
        return;
    }
    let percentage= 100-((absent-OAA)/(total)*100);
    document.getElementById("result").innerText=
    "your attendance :"+percentage+"%";
    let meme = document.getElementById("meme");
let caption = document.getElementById("caption");

if (percentage >= 90) {
    meme.src = "images/topper.jpg";
    caption.innerText = "Teacher's Favourite 🤓";
}
else if (percentage >= 75) {
    meme.src = "images/safe.jpg";
    caption.innerText = "Baal baal bach gaye 😂";
}
else if (percentage >= 60) {
    meme.src = "images/danger.jpg";
    caption.innerText = "Coordinator ma'am ko dhundo 💀";
}
else {
    meme.src = "images/critical.jpg";
    caption.innerText = "Semester khatre mein hai 😭";
}

}