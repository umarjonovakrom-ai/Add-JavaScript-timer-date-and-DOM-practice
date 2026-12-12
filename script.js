// let clearOut = document.getElementById("clearOut")
// let time = document.getElementById("time")

// let timeOut = setTimeout(() => {
//     alert("Web saytga xush kelibsiz")
// }, 5000);


// clearOut.onclick = () => {
//     clearTimeout(timeOut);
// }



// setInterval

// let timeInterval = setInterval(() => {
//     console.log("Worket Interval");
// },  3000);

// clearOut.onclick = () => {
//     clearInterval(timeInterval)
// }


// ["jan", "fev"]

// setInterval(() =>{
// let vaqt = new Date();
// a = a - 1;
// console.log(a)
// console.log(vaqt);
// console.log(vaqt.getMonth());
// console.log(vaqt.getFullYear());
// console.log(vaqt.getDate());
// console.log(vaqt.getDay());
// console.log(vaqt.getHours());
// console.log(vaqt.getMinutes());
// console.log(vaqt.getSeconds());
// console.log(vaqt.getMilliseconds());
// }, 1000);




// let a = 10;
// let Interval = setInterval(() => {
//     let vaqt = new Date();
//     a = a - 1;
//     time.textContent = a
//     if (a === 0){
//         clearInterval(Interval)
//     }else{

//     }



//     if(a > 8){
        
//         time.style.color = "green"
//     }
//     else if (a > 4){
//         time.style.color = "yellow"
//     }
//     else{
//         time.style.color = "red"
//     }
  
// }, 1000)

// clearOut.onclick = () =>{
//     clearInterval(Interval)
// }






// let box = document.getElementById("box")
// let child = document.getElementById("child")


// box.style.width = "700px"
// box.style.height = "230px"
// document.body.style.display = "flex"
// document.body.style.justifyContent = "center"
// document.body.style.alignItems = "center"
// document.body.style.margin = "px"

// child.style.width = "50px"
// child.style.height = "50px"
// child.style.backgroundColor = "black"

// document.body.style.backgroundColor = "#f7c80c"


















let hours = document.getElementById("hours");
let minutes = document.getElementById("minutes");
let seconds = document.getElementById("seconds");

let h = 18;
let m = 0;
let s = 0;

setInterval(() => {

    s++;

    if (s == 60) {
        s = 0;
        m++;
    }

    if (m == 60) {
        m = 0;
        h++;
    }

    if (h == 24) {
        h = 0;
    }

    hours.textContent = String(h).padStart(2, "0");
    minutes.textContent = String(m).padStart(2, "0");
    seconds.textContent = String(s).padStart(2, "0");

}, 1000);
