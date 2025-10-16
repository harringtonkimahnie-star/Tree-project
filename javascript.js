var reasons = [
  "Trees Provide Shade",
  "Trees help in retaining the Rainwater",
  "Trees Provide fruits",
  "Trees are natural medicines"
];

// The file names must exactly match the names of your downloaded images!
var images = [
  "img/shade.jpg",
  "img/rain.jpg",
  "img/fruit.jpg",
  "img/medicine.jpg"
];

var i = 0;
function nextslide() {
  document.getElementById("reasontext").innerHTML = reasons[i];
  document.getElementById("album").src = images[i];
  document.getElementById("audio").play();

  // 1. Increment the counter
  i++;

  // 2. Simple FIX: Loop the slideshow back to the beginning
  if (i >= reasons.length) {
      i = 0;
  }
}