/* クリックした要素をサイト上に表示したい */
let span = document.querySelector("span")
const suji = document.querySelectorAll(".suji")
const ez = document.querySelectorAll(".ez")
const shousuten = document.querySelectorAll(".shousuten")
const zero = document.querySelectorAll(".zero")



function ckbutton(buton) {
    
    let number = buton.innerHTML;
    if (number == "ac"){
        span.innerHTML = "0"
    }else if (number == "="){
        span.innerHTML = eval(span.innerHTML)
    }else {
        if (span.innerHTML == "0"){
            span.innerHTML = number
        }else {
            
            span.innerHTML += number;
        }
            
    }

}

function state (list,isDisabled){
    list.forEach((btn) => {
        btn.disabled = isDisabled;
        
    });
}    

ez.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        state(ez,true);
        state(suji,false);
    })
})

suji.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        
        state(ez,false);
        state(shousuten,false);
    })
})

shousuten.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        state(shousuten,true);
    })
})

zero.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        state(zero,false);
    })
})    