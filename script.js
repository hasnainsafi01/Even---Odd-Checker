let para1 = document.getElementById('para1')
let textinput = document.getElementById('textinput')
let btn = document.getElementById('btn')

btn.addEventListener('click',function(e){
    let numb = +textinput.value

    if (isNaN(numb)){
        para1.innerHTML = 'Please enter a valid number'
    
}else  if (numb % 2 === 0){
     
        para1.innerHTML = 'Number is Even'
    
}else{
   para1.innerHTML = 'Number is Odd'
    
}
textinput.value=''
})



