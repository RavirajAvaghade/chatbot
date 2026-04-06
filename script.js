function sendMessage(){
    let inputField = document.getElementById("userInput");
    let input = inputField.value.trim();
    let messages = document.getElementById("messages");

    if(input === "") return;

    messages.innerHTML += `<div class="user">${input}</div>`;
    inputField.value="";
    messages.scrollTop = messages.scrollHeight;

    // Show typing animation
    let typingDiv = document.createElement("div");
    typingDiv.className = "bot typing";
    typingDiv.id = "typing";
    typingDiv.innerText = "Bot is typing...";
    messages.appendChild(typingDiv);
    messages.scrollTop = messages.scrollHeight;

    setTimeout(() => {
        typingDiv.remove();
        let reply = getBotReply(input);
        messages.innerHTML += `<div class="bot">${reply}</div>`;
        messages.scrollTop = messages.scrollHeight;
    }, 1000);
}

function getBotReply(input){
    input = input.toLowerCase();

    // Greetings
    if(input === "hi" || input === "hello")
        return "Hello 👋 I am your AI Chatbot!";
    if(input.includes("good morning"))
        return "Good Morning ☀️ Have a productive day!";
    if(input.includes("good evening"))
        return "Good Evening 🌆 Hope your day was great!";
    if(input.includes("good night"))
        return "Good Night 🌙 Sweet dreams!";

    // Basic Talk
    if(input.includes("how are you"))
        return "I am doing great 😄 What about you?";
    if(input.includes("what are you doing"))
        return "I am here to help you 🤖";
    if(input.includes("your name"))
        return "My name is Smart AI Bot 🤖";
    if(input.includes("who created you"))
        return "I was created by a Raviraj developer 😎";
    if(input.includes("where are you from"))
        return "I live inside your browser 💻";

    // Polite
    if(input.includes("thank"))
        return "You're welcome 😊";
    if(input.includes("sorry"))
        return "No problem 👍";
    if(input.includes("please"))
        return "Sure! Tell me how can I help?";

    // Technology
    if(input.includes("html"))
        return "HTML is used to create structure of web pages 🌐";
    if(input.includes("css"))
        return "CSS is used to design beautiful websites 🎨";
    if(input.includes("javascript"))
        return "JavaScript makes websites interactive ⚡";
    if(input.includes("react"))
        return "React is a powerful JavaScript library ⚛️";
    if(input.includes("bootstrap"))
        return "Bootstrap helps build responsive websites 📱";
    if(input.includes("node"))
        return "Node.js allows JavaScript to run on server 🚀";
    if(input.includes("java"))
        return "Java is a powerful object-oriented programming language ☕";
    if(input.includes("python"))
        return "Python is great for AI and data science 🐍";

    // Date & Time
    if(input.includes("time"))
        return "Current time is: " + new Date().toLocaleTimeString();
    if(input.includes("date"))
        return "Today's date is: " + new Date().toLocaleDateString();

    // Motivation
    if(input.includes("motivate"))
        return "Never give up! Success is coming 💪🔥";
    if(input.includes("study"))
        return "Practice daily and you will master it 📚";
    if(input.includes("exam"))
        return "Stay confident and revise well 😎";
    if(input.includes("goal"))
        return "Set clear goals and work consistently 🎯";

    // Fun
    if(input.includes("joke"))
        return "Why do programmers hate nature? Too many bugs 🐛😂";
    if(input.includes("fun fact"))
        return "Fun fact: The first computer bug was an actual insect 🐞";
    if(input.includes("game"))
        return "Games are fun! Do you like coding games? 🎮";
    if(input.includes("love"))
        return "Love makes life beautiful ❤️";
    if(input.includes("music"))
        return "Music can boost your mood 🎵";
    if(input.includes("movie"))
        return "I like tech movies like Iron Man 🤖";

    // Random Questions
    if(input.includes("hungry"))
        return "Maybe grab a snack 🍔😋";
    if(input.includes("sad"))
        return "Everything will be okay ❤️ Stay strong!";
    if(input.includes("happy"))
        return "That’s great! Keep smiling 😊";
    if(input.includes("weather"))
        return "I cannot check live weather yet 🌤";
    if(input.includes("sports"))
        return "Sports keep you healthy 🏏⚽";

    // Goodbye
    if(input.includes("bye"))
        return "Goodbye 👋 Have a great day!";

    // Default
    return "Hmm 🤔 I am still learning. Try asking something else!";
}
// Enter key support
document.getElementById("userInput")
.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        sendMessage();
    }
});