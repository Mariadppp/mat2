document.addEventListener("DOMContentLoaded", () => {
  // вот это лучше вам не трогать, внутри тултипов оставил подсказки к выполнению задач
  enableTooltips();
});
let t17Area = document.querySelector("[data-js='t17-area']")

let t18Area = document.querySelector("[data-js='t18-area']")

let t19Area = document.querySelector("[data-js='t19-area']")

let t20Area = document.querySelector("[data-js='t20-area']")
let t20Score = document.querySelector("[data-js='t20-score']")
let score20 = 0

function CreateDiv () {
  let x = Math.floor(Math.random() * 660)
  let y = Math.floor(Math.random() * 220)
  let div = document.createElement("div")
  div.style.position = 'absolute'
  div.style.width = '100px'
  div.style.height = '100px'
  div.style.background = '#111'
  div.style.backgroundImage = 'url(img.jpg)'
  div.style.backgroundSize = 'cover'
  div.style.left = `${x}px`
  div.style.bottom = `${y}px`
  t17Area.append(div)
}
setInterval(CreateDiv, 1000)

setInterval(CreateDiv18, 2000)
function CreateDiv18 () {
  let x = t18Area.clientWidth
  let newDiv18 = document.createElement("div")
  newDiv18.style.position = 'absolute'
  newDiv18.style.width = '140px'
  newDiv18.style.height = '120px'
  newDiv18.style.background = '#111'
  newDiv18.style.backgroundImage = 'url(img2.jpg)'
  newDiv18.style.backgroundSize = 'cover'
  newDiv18.style.left = `${x}px`
  newDiv18.style.bottom = '100px'
  t18Area.append(newDiv18)
  requestAnimationFrame(() => animateDiv(newDiv18))
}
function animateDiv(newDiv18) {
    let currentLeft = parseInt(newDiv18.style.left);
    let nextLeft = currentLeft - 1;
    newDiv18.style.left = `${nextLeft}px`;
    if (nextLeft + newDiv18.offsetWidth <= 0) {
      newDiv18.remove();
      return;
    }

    requestAnimationFrame(() => animateDiv(newDiv18));
  }

  setInterval(createDivAndMove, 1000);

  function createDivAndMove() {
    let newDiv19 = document.createElement("div");
    newDiv19.className = "box";
    newDiv19.style.position = 'absolute'
    newDiv19.style.width = '120px'
    newDiv19.style.height = '100px'
    newDiv19.style.background = '#111'
    newDiv19.style.backgroundImage = 'url(img3.jpg)'
    newDiv19.style.backgroundSize = 'cover'
    t19Area.append(newDiv19);
    newDiv19.style.position = "absolute";
    let randomHeight = Math.floor(Math.random()*(t19Area.clientHeight - 100));
    newDiv19.style.top = `${randomHeight}px`;
    newDiv19.style.left = `${t19Area.clientWidth}px`;
    requestAnimationFrame(() => animateDiv(newDiv19));
  }
  function animateDiv(newDiv19) {
    let currentLeft = parseInt(newDiv19.style.left);
    let nextLeft = currentLeft - 1;
    newDiv19.style.left = `${nextLeft}px`;
    if (nextLeft + newDiv19.offsetWidth <= 0) {
      newDiv19.remove();
      return;
    }

    requestAnimationFrame(() => animateDiv(newDiv19));
  }

setInterval(CreateDiv20, 500)

function CreateDiv20 () {
  let x = Math.floor(Math.random() * 660)
  let y = Math.floor(Math.random() * 220)
  let newDiv20 = document.createElement("div20")
  newDiv20.style.position = 'absolute'
  newDiv20.style.width = '100px'
  newDiv20.style.height = '100px'
  newDiv20.style.background = '#111'
  newDiv20.style.backgroundImage = 'url(img4.jpg)'
  newDiv20.style.backgroundSize = 'cover'
  newDiv20.style.left = `${x}px`
  newDiv20.style.bottom = `${y}px`
  t20Area.append(newDiv20)
  newDiv20.addEventListener("click", () => {
    newDiv20.remove()
    score20++
    t20Score.textContent = score20
    if(score20 == 67) {
      let Img = document.createElement("div")
      Img.style.position = 'absolute'
      Img.style.width = '400px'
      Img.style.height = '400px'
      Img.style.backgroundImage = ('url(img5.jpg')
      Img.style.backgroundSize = 'cover'
      Img.style.left = `200px`
      Img.style.bottom = `0`
      t20Area.append(Img)
    }
  })
}

