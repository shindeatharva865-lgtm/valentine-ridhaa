function yesClicked() {
  document.getElementById("main").innerHTML = `
    <h1>Yayyy you said YES 💘</h1>
    <p>I made all these for you hehe 🥹</p>

    <div class="buttons">
      <button onclick="gift1()">💌 Gift 1</button>
      <button onclick="gift2()">🌹 Gift 2</button>
      <button onclick="gift3()">🎁 Gift 3</button>
    </div>
  `;
}

function gift1() {
  alert("To the love of my life 💖\nYou make my life meaningful and beautiful.");
}

function gift2() {
  alert("🌹 A bouquet of roses for the most beautiful girl 🌹");
}

function gift3() {
  alert("I can’t imagine my life without you.\nHappy Valentine’s Day ❤️");
}
function yesClicked() {
  document.getElementById("main").innerHTML = `
    <h1>Yayyy you said YES 💖</h1>
    <p>I made all these just for you 🥹</p>

    <div class="buttons">
      <button onclick="alert('💌 To the love of my life')">Gift 1</button>
      <button onclick="alert('🌹 A rose bouquet for you')">Gift 2</button>
      <button onclick="alert('❤️ I choose you, always')">Gift 3</button>
    </div>
  `;
}
