var cor = document.querySelector(".courser");

document.body.addEventListener("mousemove", (dotes) => {
  var X = dotes.x;
  var Y = dotes.y;
  console.log(Y);
  //  console.log("HAY", X, Y);
  if (X <= 5 || X >= 1530) {
    cor.style.opacity = 0;
  } else if (Y <= 5 || Y >= 690) {
    // Wapas dikhane ke liye else zaroori hai
    cor.style.opacity = 0;
  } else {
    cor.style.opacity = 1;
  }

  cor.style.left = X + "px";
  cor.style.top = Y + "px";
});

var h2 = document.querySelector(".name h2");

h2.addEventListener("mouseenter", () => {
  cor.style.width = "60px";
  cor.style.height = "60px";
  cor;
});
h2.addEventListener("mouseleave", () => {
  cor.style.width = "20px";
  cor.style.height = "20px";
});
