// date and time 
const time = document.querySelector(".time");
const date = document.querySelector(".date");


function formatTime(date)
 {
  const hrs = date.getHours() % 12 || 12;
  const min = date.getMinutes();
  const is_Am = date.getHours() < 12;

  return `${hrs.toString().padStart(2, "0")}:${min
    .toString()
    .padStart(2, "0")} ${is_Am ? "AM" : "PM"}`;
}


function formatDate(date) 
{
  const DAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];
  const MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];

  return `${DAYS[date.getDay()]}, 
  ${MONTHS[date.getMonth()]} 
  ${date.getDate()} 
  ${date.getFullYear()}`;

}

setInterval(() => 
    {
  const current = new Date();

  time.textContent = formatTime(current);
  date.textContent = formatDate(current);
}, 
200);



// ai talk 
let btn=document.querySelector("#voice_btn")
let content=document.querySelector("#btn_content")
let voice=document.querySelector("#voice")

function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="En-GB"
    window.speechSynthesis.speak(text_speak)
}

function wishMe(){
    let day = new Date()
    let hrs = day.getHours()
    if(hrs >= 0 && hrs < 12){
        speak("Good Morning")
    }
    else if(hrs >= 12 && hrs <16){
        speak("Good afternoon")
    }else{
        speak("Good Evening")
    }
}

window.addEventListener('load',()=>{
    wishMe()
})

let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition 
let recognition = new speechRecognition()
recognition.onresult = (event)=>{
    let currentIndex = event.resultIndex
    let transcript = event.results[currentIndex][0].transcript
    content.innerText = transcript
   takeCommand(transcript.toLowerCase())
}

btn.addEventListener("click",()=>{
    recognition.start()
    voice.style.display="block"
    btn.style.display="none"
})

function takeCommand(message){
voice.style.display="none"
    btn.style.display="flex"
    if(message.includes("hello")||message.includes("hey")){
        speak("hello ,what can i help you?")
    }
    else if(message.includes("who are you")){
        speak("i am Dora AI assistant, created by BPS. You can also talk to me about something serious or just have a fun conversation. Whatever is on your mind, I'm here for you.")
    }
    else if(message.includes("how are you")){
        speak("I'm doing well, thank you for asking! I'm a large language model, so I don't have feelings or emotions like humans do, but I'm always happy to chat and help with any questions or topics you'd like to discuss. How about you? How's your day going? ")
    }
    else if(message.includes("i am feeling happy")||message.includes("i am feeling good")){
        speak("That's wonderful!")
    }
    else if(message.includes("i am feeling bad")){
        speak("i'm  sorry to here that you'er feeling bad. would you like to talk about what's on your mind and how you'er feeling? i'm here to listen")
    }
    else if(message.includes("thank you")||message.includes("thanks")){
        speak("you're Welcome!")
    }
    else if(message.includes("open youtube")){
        speak("opening youtube...")
        window.open("https://youtube.com/","_blank")
    }
    else if(message.includes("open google")){
        speak("opening google...")
        window.open("https://google.com/","_blank")
    }
    else if(message.includes("open facebook")){
        speak("opening facebook...")
        window.open("https://facebook.com/","_blank")
    }
    else if(message.includes("open instagram")){
        speak("opening instagram...")
        window.open("https://instagram.com/","_blank")
    }
    else if(message.includes("open calculator")){
        speak("opening calculator..")
        window.open("calculator://")
    }
    else if(message.includes("open whatsapp")){
        speak("opening whatsapp..")
        window.open("whatsapp://")
    }
    else if(message.includes("time")){
    let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
    speak(time)
    }
    else if(message.includes("date")){
        let date=new Date().toLocaleString(undefined,{day:"numeric",month:"short",year:"numeric"})
        speak(date)
    }
    else{
        let finalText="this is what i found on internet regarding" + message.replace("dora","") || message.replace("dhora","")
        speak(finalText)
        window.open(`https://www.google.com/search?q=${message.replace("dora","")}`,"_blank")
    }
}



