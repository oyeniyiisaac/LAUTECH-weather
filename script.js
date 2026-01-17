tempCheck.addEventListener ('click', ()=>{
    // alert('wait!')
    if (tempInput.value == ''){
        fillTemp.style.display = 'block'
        fillTemp.innerHTML = 'fill your temperature'
    }else if(tempInput.value >=0 && tempInput.value <= 19){
        fillTemp.style.display = 'none'
        showTemp.innerHTML = 'The weather is cold'
    }else if(tempInput.value >= 20 && tempInput.value <= 28){
        fillTemp.style.display = 'none'
        showTemp.innerHTML = 'The weather is warm'
    }else if (tempInput.value >= 28){
        fillTemp.style.display = 'none'
        showTemp.innerHTML = 'The weather is Hot'
    }tempInput.value = ''
})