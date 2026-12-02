// ---------- MOVIE DATA ----------
var movies = [
  { title: "My Neighbor Totoro", year: 1988, icon: "🌳", color: "#A8B9A0",
    desc: "Two sisters move to the countryside and meet friendly forest spirits." },
  { title: "Kiki's Delivery Service", year: 1989, icon: "🧹", color: "#DCCDB5",
    desc: "A young witch starts a flying delivery service in a new town." },
  { title: "Princess Mononoke", year: 1997, icon: "🐺", color: "#8FA89A",
    desc: "A young warrior is caught between humans and forest spirits." },
  { title: "Spirited Away", year: 2001, icon: "🏮", color: "#C9B79C",
    desc: "A girl enters a spirit world and must save her parents." },
  { title: "Howl's Moving Castle", year: 2004, icon: "🏰", color: "#B7C4B0",
    desc: "A young woman meets a mysterious wizard and his moving castle." },
  { title: "Ponyo", year: 2008, icon: "🐠", color: "#A9C7C9",
    desc: "A magical goldfish wants to become human and meets a kind boy." }
];
 
// ---------- MOOD DATA ----------
var moods = {
  relaxing:     { text: "For a calm and cozy time, try:", picks: ["My Neighbor Totoro", "Arrietty"] },
  adventure:    { text: "For an exciting journey, try:", picks: ["Spirited Away", "Castle in the Sky", "Porco Rosso"] },
  fantasy:      { text: "For pure magic, try:", picks: ["Howl's Moving Castle", "Spirited Away", "The Cat Returns"] },
  heartwarming: { text: "For a warm feeling, try:", picks: ["Kiki's Delivery Service", "Ponyo", "Whisper of the Heart"] },
  emotional:    { text: "For a deep and emotional story, try:", picks: ["Princess Mononoke", "The Tale of the Princess Kaguya", "The Wind Rises"] }
};
 
// ---------- SHOW MOVIE CARDS ----------
var grid = document.getElementById("movieGrid");
for (var i = 0; i < movies.length; i++) {
  var m = movies[i];
  var card = document.createElement("div");
  card.className = "movie-card";
  card.innerHTML =
    '<div class="card-top" style="background:' + m.color + '">' + m.icon + '</div>' +
    '<div class="card-body">' +
      '<h3>' + m.title + '</h3>' +
      '<p class="year">Released: ' + m.year + '</p>' +
      '<p>' + m.desc + '</p>' +
    '</div>';
  grid.appendChild(card);
}
 
// ---------- MOOD BUTTONS ----------
var moodButtons = document.querySelectorAll(".mood-btn");
var moodResult = document.getElementById("moodResult");
moodButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    moodButtons.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    var info = moods[btn.dataset.mood];
    moodResult.innerHTML =
      "<p><strong>" + info.text + "</strong></p>" +
      "<p>" + info.picks.join(" &bull; ") + "</p>" +
      '<button class="btn" onclick="openChat()">Ask Ghibli Guide for more</button>';
  });
});
 
// ---------- OPEN THE CHATBOT ----------
function openChat() {
  if (window.botpress && typeof window.botpress.open === "function") {
    window.botpress.open();
  } else {
    alert("The chatbot is still loading. Please click the chat bubble at the bottom right.");
  }
}
 
// ---------- PHONE MENU ----------
document.getElementById("menuToggle").addEventListener("click", function () {
  document.getElementById("navLinks").classList.toggle("open");
});
