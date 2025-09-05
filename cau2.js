ktsohh()
function ktsohh(){
    var n = inputSO
    var inputSO = Number(prompt("nhập số bất kỳ"));
    if (isNaN(inputSO) || !Number.isInteger(inputSO) || inputSO <= 0 ) {
        alert("đầu vào không hợp lệ vui lòng nhập số nguyên dương!")
        return false;
    }
    let sumuoc = 0 ;
    for(var i=0 ; i < inputSO ; i++ ) {
        if( n % i === 0){
            alert
            sumuoc += i ;
        }
    }
    const isKT = sumuoc === n;
    if(isKT){
        alert("true");
    }
    else {
        alert ("false");
    }

}