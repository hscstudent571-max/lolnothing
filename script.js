const quotes = [
  "Be yourself — that’s the real beauty.",
  "Dream big and shine bright!",
  "Confidence makes you glow.",
  "Hard work always pays off!",
  "Smile — it suits you best 💕"
];

function changeQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").textContent = quotes[random];
}
