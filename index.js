// setTimeout() = function in JS that allows you to schedule 
//                the execution of a function after an amount of time (miliseconds)
//                Times are approximate (varies based on the workload of the JS runtime env.)

//                setTimeout(callback, delay);
//                clearTimeout(timeoutId) = can cancel a timeout before it triggers



/*
function sayHello(){
    window.alert("Hello!");
}
setTimeout(sayHello, 3000);



setTimeout(function(){window.alert("How you doing!")}, 3000);


const timeoutId = setTimeout(() => window.alert("Goodbye!"), 3000);
clearTimeout(timeoutId);
*/

let timeoutId;


function startTimer(){
    timeoutId = setTimeout(() => window.alert("Don't press the button again!"), 3000);
    console.log("Starter");
}

function clearTimer(){
    clearTimeout(timeoutId);
    console.log("Cleared");
}