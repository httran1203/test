ktsohh()
function ktsohh(){
    var n = inputSO
    var inputSO = Number(prompt("nhập số bất kỳ"));
    if (isNaN(inputSO) || !Number.isInteger(inputSO) || inputSO <= 0 ) {
        alert("đầu vào không hợp lệ vui lòng nhập số nguyên dương!")
        return false;
    }
    var sumuoc = 0 ;
    var sumuoc1 = inputSO
    for(var i=0 ; i < sumuoc1 ; i++ ) {
        if( sumuoc1 % i === 0){
            sumuoc += i ;
        }
    }
    const isKT = sumuoc === inputSO;
    console.log(isKT)
    if(isKT){
        alert("true");
    }
    else {
        alert ("false");
    }

}