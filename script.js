let arr = [
    { 
      team: "Real Madrid",
      country: "Spain",
      UCL_Titles: 15,
      Stadium: "Santiago Bernabéu",
      Primary: "Grey",
      Secondary: "Blue"
    },
    { 
      team: "Manchester United",
      country: "England",
      UCL_Titles: 3,
      Stadium: "Old Trafford",
      Primary: "Red", 
      Secondary: "Yellow"
    },
    { 
      team: "AC Milan",
      country: "Italy",
      UCL_Titles: 7,
      Stadium: "San Siro",
      Primary: "Red",
      Secondary: "Black"
    },
    { 
      team: "Barcelona",
      country: "Spain",
      UCL_Titles: 5,
      Stadium: "Camp Nou",
      Primary: "Blue",
      Secondary: "Red"
    },
    { 
      team: "Liverpool",
      country: "England",
      UCL_Titles: 6,
      Stadium: "Anfield",
      Primary: "Red", 
      Secondary: "Crimson"
    },
    { 
      team: "Arsenal",
      country: "England",
      UCL_Titles: 0,
      Stadium: "Emirates Stadium",
      Primary: "Red",
      Secondary:"Black" 
    },
    { 
      team: "PSG",
      country: "France",
      UCL_Titles: 1,
      Stadium: "Parc des Princes",
      Primary:"DarkBlue",
      Secondary:"Red" 
    }
]


let btn = document.querySelector('button');
let h1 = document.querySelector('h1');
let body = document.querySelector('body');
let title = document.querySelector('#WinnerCups > h2');


btn.addEventListener('click' , function(){
    let a = Math.floor(Math.random() * arr.length);
    h1.innerHTML = `${arr[a].team} `;
    title.innerHTML = `UCL Titles:${arr[a].UCL_Titles}`;
    h1.style.fontSize = "5rem";
    h1.style.backgroundColor = arr[a].Primary;
    body.style.backgroundColor = arr[a].Secondary;
})