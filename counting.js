
const games = [ "Steam",
 "Epic Games",
"Ubisoft",
 "EA",
 "Call of Duty: Modern Warfare (2007)",
 "Call of Duty: Modern Warfare 2 (2009)",
 "Call of Duty: Modern Warfare 3 (2011)",
 "The First Descendant",
 "PUBG",
 "War Thunder",
 "Marvel Rivals",
 "GTA 5",
 "GTA San Andreas",
 "GTA Vice City",
 "GTA 3",
 "Forza Horizon 4",
 "Asphalt Legends Unite",
 "Farlight 84",
 "Mech Arena",
 "Blood Strike",
 "Delta Force",
 "Elden Ring",
 "MiSide",
 "Resident Evil 3",
 "Stellar Blade",
 "Wuthering of Waves",
 "Mecha Break",
 "Le Mans Ultimate",
 "The Finals",
 "Ranch Simulator",
 "Truck World: Australia",
 "Call Of Duty: Ghost",
 "Call of Duty: Infinity Warfare",
 "Assetto Corsa",
 "Call Of Duty: Advance Warfare",
 "Crysis Remastered",
 "Crysis 2 Remastered",
 "Crysis 3 Remastered",
 "Call of Duty Black Ops 1",
 "Call of Duty Black Ops 2",
 "Call of Duty Black Ops 3",
 "Ace Combat 7",
 "Battlefield 6",
 "Counter Strike 2",
 "Once Human",
 "Arena Breakout Infinite",
 "Prey",
 "Injustice 2",
 "Destiny 2"]


function totalNumbers (games){
  let topText = '';
  const text2 = `"The total number of games played ${games.length}!!"`;
  topText += text2;
  document.querySelector('.js-number').innerHTML = topText;
}

totalNumbers(games);




function indexGames (games) {
  let n = 0;
  let indexText ='';
  for (let i = 0; i< games.length; i++) {
    n++;
    const indexElements = `<div class="game-name">${n}. ${games[i]}</div>`;
    indexText += indexElements;
  }

  document.querySelector('.index-games').innerHTML= indexText;
}

indexGames(games);

function adding (games) {
  const inputElement = document.querySelector('.js-games');
  const inputValue = inputElement.value;
  if(games.includes(inputValue)){
    alert(`you have played ${inputValue} before`);
  }else {
    function updateGames (games){
    games.push(inputValue);
    indexGames(games);
    }
    updateGames(games);
    totalNumbers(games);
  }
}





