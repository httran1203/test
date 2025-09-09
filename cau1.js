var n = 50;
var cont = 0;
var intArray = [];
let nhapvao;
do{
 nhapvao = Number(prompt( "hãy nhập số từ 1 đến 50"));
 if (isNaN(nhapvao) || nhapvao < 1 || nhapvao > 50) {
    alert("Số bạn nhập không hợp lệ. Vui lòng nhập lại một số từ 1 đến 50.");
 }
}
 while (nhapvao < 1 || nhapvao >50 || isNaN(nhapvao));


for (var i=0; i < n ; i ++){
intArray[i] = i + 1 
}
console.log(intArray)

var sum = 0
for ( var i=0 ; i < intArray.length ; i++){
    if (intArray[i] % 3 === 0) {
        sum += intArray[i];
        cont ++ ;
       //alert("tbc số chia hết cho 3 là: " + sum);
    }
    console.log(cont)
    console.log(sum)
}
if(cont > 0){
    var tbc = sum / cont
    console.log(tbc)
    alert("tbc số chia hết cho 3 là: " + tbc);
    }
    else {
        alert("không có số nào chia hết cho 3");
    }
