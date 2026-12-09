// ============================================================
//  Here are the fun stuff
// ============================================================

var EMAIL = "dimitrova.contact@abv.bg";

// I am using Web3Forms for my email form
// Paste it between the quotes. While it says "PASTE_YOUR_KEY_HERE" the form
// uses the old method (opens the email app), so nothing breaks.
var ACCESS_KEY = "1ef40461-83e7-49ac-8f2d-0740269eff65";


// ============================================================
//  CASE STUDIES
//  One block per project. All four projects get the SAME kind of
//  popup, built from their own folder in assets/projects/.
//
//  For each project the "folder" is the name of its folder, for example
//  "mebelino" means the pictures are in assets/projects/mebelino/
//  Files that folder needs (replace the grey placeholder pictures, keep the names):
//    logo        = square logo shown in the list
//    wide        = wide picture shown when you hover the row
//    popup-full   = the whole popup design as ONE picture (desktop, 1536 px wide)
//    popup-mobile = the whole popup design as ONE tall picture (phones, 1080 px wide)
//
//  button = the colors of the "Open project" button of that project:
//    from / to = the two ends of the gradient, border = the thin line,
//    glow = the soft shadow around it, text = the letters.
//    (You don't need it: without a button line the project gets the default
//    silver button. Only add one if a project should have its own color.)
//    Example:  button: { from: "#14502a", to: "#3f9b4a", border: "#3f9b4a", glow: "rgba(63,155,74,.5)", text: "#fff" },
//
//  kind = second line next to the project (what the project is)
//  desc = third line, smaller and faded (short description of the brand)
//
//  To add a project: copy a block, change the name, folder and texts.
// ============================================================

// The picture type of all projects. If your files are PNG or JPG,
// change ".webp" here and every picture name follows.
var EXT = ".webp";
function img(folder, name){ return "assets/projects/" + folder + "/" + name + EXT; }

var PROJECTS = [
  {
    name: "Zlobster",
    folder: "zlobster",
    kind: "Logo and Packaging Design",   // line 2: what the project is
    desc: "Energy drink produced for the Bulgarian and Romanian market.",   // line 3: short description of the brand (hidden on phones)
    subtitle: "Brand identity, logo & packaging design"   // short description, used as the picture description (alt text)
  },
  {
    name: "Mebelino",
    folder: "mebelino",
    kind: "Logo Redesign",   // line 2: what the project is
    desc: "Established Bulgarian furniture company.",   // line 3: short description of the brand (hidden on phones)
    subtitle: "Brand identity & logo design"   // short description, used as the picture description (alt text)
  },
  {
    name: "Grewia",
    folder: "grewia",
    kind: "Logo and Packaging Design",   // line 2: what the project is
    desc: "Natural supplement based on blueberry extract.",   // line 3: short description of the brand (hidden on phones)
    subtitle: "Brand identity & logo design"   // short description, used as the picture description (alt text)
  },
  {
    name: "Athlete Apparel",
    folder: "athlete-apparel",
    kind: "Brand Identity and Logo Design",   // line 2: what the project is
    desc: "Bulgarian sportswear company.",   // line 3: short description of the brand (hidden on phones)
    subtitle: "Brand identity & logo design"   // short description, used as the picture description (alt text)
  }
];

// Projects with a "folder" get their picture paths filled in automatically.
PROJECTS.forEach(function(p){
  if (p.folder) { p.logo = img(p.folder, "logo"); p.wide = img(p.folder, "wide"); }
});


// ============================================================
//  POPUP TEMPLATE for projects 2, 3 and 4
//  Builds the popup HTML from the project's folder:
//    desktop = popup-full picture   |   phones = popup-mobile picture
//  The invisible close button (popx) sits over the X in your desktop design.
//  Its position is --l / --t / --w / --h in style.css (.popx).
// ============================================================
function makePopup(p){
  var f = p.folder;
  return `
  <div class="popimg">
    <img src="${img(f, "popup-full")}" alt="${p.name}: ${p.subtitle}">
    <button class="popx" data-close aria-label="Close project"></button>
  </div>
  <div class="popmob">
    <img src="${img(f, "popup-mobile")}" alt="${p.name}: ${p.subtitle}">
  </div>`;
}

// Attach the popup to every project (a project with a ".rich" popup shows it instead of the simple gallery).
PROJECTS.forEach(function(p){ if (p.folder) p.rich = makePopup(p); });


// ============================================================
//  BUILD THE CASE STUDY ROWS on the page
//  (takes the PROJECTS list above and creates the HTML for each)
// ============================================================
var C = document.getElementById("cases");
// Turns a project's "button" colors into CSS variables that style.css reads
function btnStyle(p){
  var b = p.button; if (!b) return "";
  return ' style="--b-from:' + b.from + ';--b-to:' + b.to + ';--b-border:' + b.border + ';--b-glow:' + b.glow + ';--b-text:' + b.text + '"';
}
PROJECTS.forEach(function(p){
  C.insertAdjacentHTML("beforeend",
    '<article class="case" tabindex="0"' + btnStyle(p) + '><div class="img"><img class="wide" src="' + p.wide + '" alt=""><img class="logo" src="' + p.logo + '" alt="Logo of ' + p.name + '">' +
    '<div class="over"><strong>' + p.name + '</strong><a class="btn" href="#">Open project</a></div></div>' +
    '<div class="info"><h3>' + p.name + '</h3><p class="kind">' + p.kind + '</p><p class="desc">' + p.desc + '</p></div></article>');
});

// ============================================================
//  POPUP WINDOW: fills it with the chosen project, opens, closes
// ============================================================
function fillGal(name){
  var p = PROJECTS.filter(function(x){ return x.name === name; })[0]; if (!p) return;
  var box = document.querySelector("#modal .box"), rich = document.getElementById("mrich"), def = document.getElementById("mdefault");
  document.getElementById("mtitle").textContent = name;
  if (p.rich) { rich.innerHTML = p.rich; Array.prototype.forEach.call(rich.querySelectorAll("[data-close]"), function(b){ b.addEventListener("click", closeM); }); rich.hidden = false; def.hidden = true; box.classList.add("rich"); }
  else {
    rich.hidden = true; rich.innerHTML = ""; def.hidden = false; box.classList.remove("rich");
    document.querySelector("#modal .gal").innerHTML = '<img src="' + p.logo + '" alt="">' + '<img src="' + p.wide + '" alt="">' + '<img src="' + p.wide2 + '" alt="">';
    document.querySelector("#mdefault > p").textContent = p.text;
  }
}
var M = document.getElementById("modal"), last = null;
function openM(name){ fillGal(name); last = document.activeElement; document.getElementById("mtitle").textContent = name; M.hidden = false; M.classList.add("show"); document.body.style.overflow = "hidden"; var fb = document.getElementById("mclose"); if (fb.offsetParent === null) fb = M.querySelector(".popx"); if (fb) fb.focus(); }
function closeM(){ M.classList.remove("show"); M.hidden = true; document.body.style.overflow = ""; if (last) last.focus(); }
C.addEventListener("click", function(e){
  var c = e.target.closest(".case"); if (!c) return;
  var a = e.target.closest("a");
  if (a) { e.preventDefault(); openM(c.querySelector(".over strong").textContent); }
  else c.classList.toggle("open");
});
document.getElementById("mclose").addEventListener("click", closeM);
M.addEventListener("click", function(e){ if (e.target === M) closeM(); });
document.addEventListener("keydown", function(e){ if (e.key === "Escape" && M.classList.contains("show")) closeM(); });


// ============================================================
//  CONTACT FORM: sends the message to your inbox
//  1. The visitor fills in the form and presses the button.
//  2. fetch() sends the message to Web3Forms in the background.
//  3. Web3Forms forwards it to your email.
//  4. The visitor sees a message under the form (the <p id="status">).
// ============================================================
document.getElementById("form").addEventListener("submit", function(e){
  e.preventDefault();                       // stop the page from reloading
  var f = e.target, s = document.getElementById("status");

  // Backup: no key yet, so open the visitor's email app like before
  if (ACCESS_KEY === "PASTE_YOUR_KEY_HERE") {
    var body = f.message.value + "\n\n" + f.name.value + " (" + f.email.value + ")";
    location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Message from " + f.name.value) + "&body=" + encodeURIComponent(body);
    s.textContent = "Opening your email app to send the message.";
    return;                                 // stop here, do not run the code below
  }

  s.textContent = "Sending...";

  fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({                  // the package of data we send
      access_key: ACCESS_KEY,
      name: f.name.value,
      email: f.email.value,
      message: f.message.value,
      subject: "Message from " + f.name.value
    })
  })
  .then(function(r){ return r.json(); })    // read the answer
  .then(function(data){
    if (data.success) {
      s.textContent = "Thank you! Your message was sent.";
      f.reset();                            // empty the form
    } else {
      s.textContent = "Something went wrong. Please email me at " + EMAIL;
    }
  })
  .catch(function(){                        // runs if the internet fails
    s.textContent = "Could not send. Please email me at " + EMAIL;
  });
});


// ============================================================
//  TYPING EFFECT: Designer / Developer / Dreamer
// ============================================================
(function(){
  var el = document.getElementById("typed");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var words = ["esigner","eveloper","reamer"], w = 0, i = 0, del = false;
  el.textContent = "";
  function tick(){
    var word = words[w], delay = del ? 55 : 110;
    if (!del) { i++; el.textContent = word.slice(0, i); if (i === word.length) { del = true; delay = 1500; } }
    else { i--; el.textContent = word.slice(0, i); if (i === 0) { del = false; w = (w + 1) % words.length; delay = 350; } }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 500);
})();
// ============================================================
//  Makes "Welcome to my creative universe" exactly as wide as the two buttons below it
// ============================================================
function fitSub(){
  var s = document.querySelector(".hero p.sub"), b = document.querySelectorAll(".hero .btns .btn");
  if (!s || b.length < 2) return;
  s.style.fontSize = ""; s.style.whiteSpace = ""; s.style.width = "";
  var r1 = b[0].getBoundingClientRect(), r2 = b[b.length - 1].getBoundingClientRect();
  if (Math.abs(r2.top - r1.top) > 5) return; // buttons wrapped on a very narrow screen
  var target = r2.right - r1.left;
  s.style.whiteSpace = "nowrap"; s.style.width = "max-content"; s.style.fontSize = "20px";
  var w = s.getBoundingClientRect().width;
  s.style.fontSize = Math.max(10, Math.min(24, 20 * target / w)) + "px";
}
fitSub();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitSub);
window.addEventListener("resize", fitSub);
