function startTraining(){

window.location.href="training.html"

}

function openChat(project){

localStorage.setItem("project",project)

window.location.href="chat.html"

}

function sendMessage(){

let reply = document.getElementById("reply").value

let score = 0

if(reply.includes("hello") || reply.includes("hi")){
score += 30
}

if(reply.includes("?")){
score += 30
}

if(reply.length > 30){
score += 40
}

document.getElementById("result").innerText =
"Your proposal score: " + score

if(score >= 30){

document.getElementById("result").innerText +=
"\nAI Client Simulation Unlocked!"

}

}