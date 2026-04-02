let gameSeq = [];
let userSeq = [];
let h3 = document.querySelector('h3');
let btns = ["yellow","red","green","purple"];

let started = false;
let level = 0;

document.addEventListener("keypress",function()
{
    if (started == false)
    {
        console.log("game started");
        started =true ;
        levelup();
    }
})

function gameflash(btn)
{
    btn.classList.add("flash");
    setTimeout(function()
{
    btn.classList.remove("flash");
},250)
}

function userflash(btn)
{
    btn.classList.add("userflash");
    setTimeout(function()
{
    btn.classList.remove("userflash");
},250)
}

function levelup()
{
    userSeq =[];
level++;
h3.innerText = `level ${level}`;

let randIntx = Math.floor(Math.random() *4);
let btnIndx = btns[randIntx];
let randcolour = document.querySelector(`.${btnIndx}`);
gameSeq.push(btnIndx);
console.log(gameSeq);
gameflash(randcolour);
};


function checkans(idx)
{
    if(userSeq[idx]==gameSeq[idx])
    {
        if(userSeq.length==gameSeq.length)
        {
            setTimeout(levelup,500)
        }
    }
    else{
        h3.innerHTML =`game over! your score was <b> ${level}</b> <br> press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function()
    {
         document.querySelector("body").style.backgroundColor = "white";

    },1000)
        reset();
    }
}

function reset ()
{
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}








function btnpress() {
    let btn = this;
    userflash(this);

    usercolour = btn.getAttribute("id");
    console.log(usercolour)
    userSeq.push(usercolour);
    checkans(userSeq.length-1);
}

let allbtn = document.querySelectorAll(".btn");
for (let btn of allbtn) {
    btn.addEventListener("click", btnpress);
}
