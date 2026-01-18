// selecting elements
const c = document.querySelector(".clear");
const ac = document.querySelector(".all_clear");
const nine = document.querySelector(".nine");
const eight = document.querySelector(".eight");
const seven = document.querySelector(".seven");
const six = document.querySelector(".six");
const five = document.querySelector(".five");
const four = document.querySelector(".four");
const three = document.querySelector(".three");
const two = document.querySelector(".two");
const one = document.querySelector(".one");
const zero = document.querySelector(".zero");
const db0 = document.querySelector(".doublezero");
const pt = document.querySelector(".point");
const plus = document.querySelector(".row_plus");
const minus = document.querySelector(".row_minus");
const mul = document.querySelector(".row_mul");
const div = document.querySelector(".row_div");
const equal = document.querySelector(".row_equal");
const main = document.querySelector(".text");

// making function of working
// function making_changes{

// }

window.addEventListener("keydown",(val)=>{
  console.log(val.key);
// NINE  
  if(val.key=="9"){
  if (main.textContent === "0") {
    main.textContent = "9";
  } else {
    main.textContent = main.textContent + "9";
  }
 }

//  EIGHT
  if(val.key=="8"){
  if (main.textContent === "0") {
    main.textContent = "8";
  } else {
    main.textContent = main.textContent + "8";
  }
 }

// SEVEN
  if(val.key=="7"){
  if (main.textContent === "0") {
    main.textContent = "7";
  } else {
    main.textContent = main.textContent + "7";
  }
 }

// SIX
  if(val.key=="6"){
  if (main.textContent === "0") {
    main.textContent = "6";
  } else {
    main.textContent = main.textContent + "6";
  }
 }

// FIVE
  if(val.key=="5"){
  if (main.textContent === "0") {
    main.textContent = "5";
  } else {
    main.textContent = main.textContent + "5";
  }
 }

// FOUR
  if(val.key=="4"){
  if (main.textContent === "0") {
    main.textContent = "4";
  } else {
    main.textContent = main.textContent + "4";
  }
 }

// THREE
  if(val.key=="3"){
  if (main.textContent === "0") {
    main.textContent = "3";
  } else {
    main.textContent = main.textContent + "3";
  }
 }

// TWO
  if(val.key=="2"){
  if (main.textContent === "0") {
    main.textContent = "2";
  } else {
    main.textContent = main.textContent + "2";
  }
 }

// ONE
  if(val.key=="1"){
  if (main.textContent === "0") {
    main.textContent = "1";
  } else {
    main.textContent = main.textContent + "1";
  }
 }

// ZERO
if(val.key=="0"){
 if (main.textContent === "0") {
    main.textContent = "0";
  } else {
    main.textContent = main.textContent + "0";
  }
}

//POINT
if(val.key === "."){
    let string = main.textContent;
    if (string.slice(string.length - 1, string.length) === "."){
    main.textContent = main.textContent.slice(0, main.textContent.length - 1) + ".";
}
    else {
    main.textContent = main.textContent + ".";
  }
}

// PLUS
if(val.key=="+"){  let string = main.textContent;
  if (
    string.slice(string.length - 1, string.length) === "+" ||
    string.slice(string.length - 1, string.length) === "-" ||
    string.slice(string.length - 1, string.length) === "/" ||
    string.slice(string.length - 1, string.length) === "*"
  ) {
    main.textContent =
      main.textContent.slice(0, main.textContent.length - 1) + "+";
  } else {
    main.textContent = main.textContent + "+";
  }}

// MINUS
  if(val.key=="-"){
    let string = main.textContent;
  if (
    string.slice(string.length - 1, string.length) === "+" ||
    string.slice(string.length - 1, string.length) === "-" ||
    string.slice(string.length - 1, string.length) === "/" ||
    string.slice(string.length - 1, string.length) === "*"
  ) {
    main.textContent =
      main.textContent.slice(0, main.textContent.length - 1) + "-";
  } else {
    main.textContent = main.textContent + "-";
  }
}

// MULTIPLY
 if(val.key=="*"){
  let string = main.textContent;
  if (
    string.slice(string.length - 1, string.length) === "+" ||
    string.slice(string.length - 1, string.length) === "-" ||
    string.slice(string.length - 1, string.length) === "/" ||
    string.slice(string.length - 1, string.length) === "*"
  ) {
    main.textContent =
      main.textContent.slice(0, main.textContent.length - 1) + "*";
  } else {
    main.textContent = main.textContent + "*";
  }
 }

//  DIVIDE
 if(val.key=="/"){
  let string = main.textContent;
  if (
    string.slice(string.length - 1, string.length) === "+" ||
    string.slice(string.length - 1, string.length) === "-" ||
    string.slice(string.length - 1, string.length) === "/" ||
    string.slice(string.length - 1, string.length) === "*"
  ) {
    main.textContent =
      main.textContent.slice(0, main.textContent.length - 1) + "/";
  } else {
    main.textContent = main.textContent + "/";
  }
 }

//CLEAR
if(val.key == "Backspace"){
  let prevString = main.textContent
  let string = main.textContent;
  if (main.textContent !== "0") {
    if (string.length == 1) {
      main.textContent = 0;
    } else {
      let string2 = string.slice(0, string.length - 1);
      main.textContent = string2;
    }
  }
}

//ALL CLAER
if(val.key == "Delete"){
  main.textContent = "0";
}

//EQUAL --> ENTER
if(val.key == "Enter" || val.key == "="){
   let str= main.textContent;
    let count = 0;
    for(const c of str){
      if(c == "."){
        count = count + 1
        break
      }
    }
    if(count == 0){
      let num = eval(str);
      main.textContent=num;
    }
    else{
     let num=eval(str).toFixed(4);
     main.textContent=num;
    }
}
//HIS

})


c.addEventListener("click", () => {
  let string = main.textContent;
  if (main.textContent !== "0") {
    if (string.length == 1) {
      main.textContent = 0;
    } else {
      let string2 = string.slice(0, string.length - 1);
      main.textContent = string2;
    }
  }
});
ac.addEventListener("click", () => {
  main.textContent = "0";
});
nine.addEventListener("click", () => {
  if (main.textContent === "0") {
    main.textContent = "9";
  } else {
    main.textContent = main.textContent + "9";
  }
});
eight.addEventListener("click", () => {
  if (main.textContent === "0") {
    main.textContent = "8";
  } else {
    main.textContent = main.textContent + "8";
  }
});
seven.addEventListener("click", () => {
  if (main.textContent === "0") {
    main.textContent = "7";
  } else {
    main.textContent = main.textContent + "7";
  }
});
six.addEventListener("click", () => {
  if (main.textContent === "0") {
    main.textContent = "6";
  } else {
    main.textContent = main.textContent + "6";
  }
});
five.addEventListener("click", () => {
  if (main.innerHTML === "0") {
    main.innerHTML = "5";
  } else {
    main.innerHTML = main.innerHTML + "5";
  }
});
four.addEventListener("click", () => {
  if (main.textContent === "0") {
    main.textContent = "4";
  } else {
    main.textContent = main.textContent + "4";
  }
});
three.addEventListener("click", () => {
  if (main.textContent === "0") {
    main.textContent = "3";
  } else {
    main.textContent = main.textContent + "3";
  }
});
two.addEventListener("click", () => {
  if (main.textContent === "0") {
    main.textContent = "2";
  } else {
    main.textContent = main.textContent + "2";
  }
});
one.addEventListener("click", () => {
  if (main.textContent === "0") {
    main.textContent = "1";
  } else {
    main.textContent = main.textContent + "1";
  }
});
zero.addEventListener("click", () => {
  if (main.textContent === "0") {
    main.textContent = "0";
  } else {
    main.textContent = main.textContent + "0";
  }
});
db0.addEventListener("click", () => {
  if (main.textContent === "0") {
    main.textContent = "00";
  } else {
    main.textContent = main.textContent + "00";
  }
});
  
pt.addEventListener("click", () => {
  let string = main.textContent;
     if (string.slice(string.length - 1, string.length) === "."){
    main.textContent = main.textContent.slice(0, main.textContent.length - 1) + ".";
}
    else {
    main.textContent = main.textContent + ".";
  }
});
plus.addEventListener("click", () => {
  let string = main.textContent;
  if (
    string.slice(string.length - 1, string.length) === "+" ||
    string.slice(string.length - 1, string.length) === "-" ||
    string.slice(string.length - 1, string.length) === "/" ||
    string.slice(string.length - 1, string.length) === "*"
  ) {
    main.textContent =
      main.textContent.slice(0, main.textContent.length - 1) + "+";
  } else {
    main.textContent = main.textContent + "+";
  }
});
minus.addEventListener("click", () => {
  let string = main.textContent;
  if (
    string.slice(string.length - 1, string.length) === "+" ||
    string.slice(string.length - 1, string.length) === "-" ||
    string.slice(string.length - 1, string.length) === "/" ||
    string.slice(string.length - 1, string.length) === "*"
  ) {
    main.textContent =
      main.textContent.slice(0, main.textContent.length - 1) + "-";
  } else {
    main.textContent = main.textContent + "-";
  }
});
mul.addEventListener("click", () => {
  let string = main.textContent;
  if (
    string.slice(string.length - 1, string.length) === "+" ||
    string.slice(string.length - 1, string.length) === "-" ||
    string.slice(string.length - 1, string.length) === "/" ||
    string.slice(string.length - 1, string.length) === "*"
  ) {
    main.textContent =
      main.textContent.slice(0, main.textContent.length - 1) + "*";
  } else {
    main.textContent = main.textContent + "*";
  }
});
div.addEventListener("click", () => {
  let string = main.textContent;
  if (
    string.slice(string.length - 1, string.length) === "+" ||
    string.slice(string.length - 1, string.length) === "-" ||
    string.slice(string.length - 1, string.length) === "/" ||
    string.slice(string.length - 1, string.length) === "*"
  ) {
    main.textContent =
      main.textContent.slice(0, main.textContent.length - 1) + "/";
  } else {
    main.textContent = main.textContent + "/";
  }
});
equal.addEventListener("click", () => {
    let str= main.textContent;
    let count = 0;
    for(const c of str){
      if(c == "."){
        count = count + 1
        break
      }
    }
    if(count == 0){
      let num = eval(str);
      main.textContent=num;
    }
    else{
     let num=eval(str).toFixed(4);
     main.textContent=num;
    }

});
