//onload
function loadfunction() {
  alert("Page is loaded");
  console.log("The Page was successfully loaded")
}
//onchange
function changefunction(a){
    console.log('Change the value')
}

//onclick
function clickfunction(b){
    console.log("Present Date & Time:"+Date())
}

//onmouseover
function big(x) {
    x.style.height = '100px';
    x.style.width = '100px';
    console.log('Mouse is over!')
}

//onmouseout
function small(y) {
    y.style.height = '40px';
    y.style.width = '40px';
    console.log ('Move is out!')
}

//onkeypress
function keypressunction() {
  console.log("the key is press");
}

//onkeydown
function keydownfunction (down) {
    console.log('the key is down');
}

//onkeyup
function keyupfunction (up) {
    console.log('the key is up');
}
