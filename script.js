let display = document.getElementById("display")

function getValue(valor){
   insertDisplay(valor)
}
function insertDisplay(valor){
   display.value += `${valor}`
}

function calcular(){
  
    try{
    let respost = eval(display.value)
    display.value = respost
    }catch(e){
      alert("Expressao incorreta")
    }   
}