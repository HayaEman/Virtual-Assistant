/* sab say phyly button ko acess krna hai  */
let btn=document.querySelector("#btn")
let content=document.querySelector("#content")
let voice=document.querySelector("#voice")

/* fuction for speech  */
function speak(text){
    /* object speak SpeechSynthesis */
    let text_speak=new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
   text_speak.lang = "hi-GB"; 
    window.speechSynthesis.speak(text_speak)   /* .speak function hai jis mai text_speakko pass kia hai */
}

function wishMe(){
    let day=new Date()
    let hours=day.getHours()
    if(hours>=0 && hours<12){
        speak("Good Morning haya")
    }
    else if(hours>=12 && hours<16){
        speak("Good Afternoon haya")
    }
    else{
        speak("Good Evening haya")
    }

}


window.speechSynthesis.onvoiceschanged = () => {
    wishMe();
}
/* window.addEventListener('load',()=>{
    wishMe()
})  */
/* btn.addEventListener("click", () => {
    wishMe();
}); */


/* speech recognition  */
 
let speechRecognition= window.SpeechRecognition || window.webkitSpeechRecognition
let recognition = new speechRecognition()
recognition.onresult=( event )=>{

    let currentIndex=event.resultIndex
    let transcript=event.results[currentIndex][0].transcript
    content.innerText=transcript
    takeCommand(transcript.toLowerCase())
}

btn.addEventListener("click",()=>{
    recognition.start()
    btn.style.display="none"
    voice.style.display="block"
})

function takeCommand(message){
        btn.style.display="flex"
        voice.style.display="none"
    if(message.includes("hello")||message.includes("hi")){
        speak("hello sir, what can i help you?")
    }
    else if(message.includes("who are you")||message.includes("tum kon ho")){
        speak("i am virtual assistant, created by Miss Haya")
    }
    else if(message.includes("open youtube")||message.includes("youtube kholo")){
        speak("opening youtube....")
        window.open("https://www.youtube.com/")
    }
    else if(message.includes("open google")||message.includes("google kholo")){
        speak("opening google....")
        window.open("https://www.google.com/")
    }
    else if(message.includes("open instagram")||message.includes("instagram kholo")){
        speak("opening instagram....")
        window.open("https://www.instagram.com/")
    }
    else if(message.includes("open facebook")||message.includes("facebook kholo")){
        speak("opening facebook....")
        window.open("https://www.facebook.com/")
    }
    else if(message.includes("open calculator")||message.includes("calculator kholo")){
        speak("opening calculator....")
        window.open("calculator://")
    }
    else if(message.includes("time")||message.includes("time kia ho rha hai")){
       let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
       speak(time)
    }
    else if(message.includes("date")||message.includes("tarikh")){
       let date=new Date().toLocaleString(undefined,{day:"numeric",month:"short"})
       speak(date)
    }
    else if(message.includes("haya")||message.includes("emans")){
        speak("Haya is currently pursuing a BS in Artificial Intelligence. She brings hands-on experience as a freelance web developer, Search specialist, blogger, and content creator, delivering responsive websites.")

    }
    else if(message.includes("technical skill")||message.includes("skill")){
    speak(" Haya's technical skill set includes HTML, CSS, JavaScript, Python, WordPress, and leading Search engine optimization tools.")

    }
    else if(message.includes("good")||message.includes("shabash")){
    speak(" Fantastic! Let me know if you need anything.")

    }
    else if(message.includes("do you know who is my friend")||message.includes("my friend is ")){
    speak(" yes! your friend name is iman fatima the legend")
    }
    else if(message.includes("imaan meri kya hai")||message.includes("iman is my ")){
    speak(" jan, rasguli, gulab jaman, dil, soul aur bhi bohat khuch mujhay bataty sharam ati hai")
    }
    else{
        let finalText= "this is what i found on internet regarding"+ message.replace("Alex","")||message.replace("Alex","")
        speak(finalText)
        window.open(`https://www.google.com/search?q=${message.replace("Alex","")||message.replace("Alex","")}`)
    }

}

