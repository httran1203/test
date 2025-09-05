var n = 50;
var cont = 0;
var intArray = [];
var nhapvao = Number(prompt( "hãy nhập số từ 1 đến 50"));

for (var i=0; i <n ; i ++){
intArray[i] = i + 1 
}
var sum = 0
for ( var i=0 ; i < intArray.length ; i++){
    if (intArray[i] % 3 === 0) {
        sum += intArray[i];
        cont++;
    }
}
if(cont>0){
    var tbc = sum / cont
    alert("tbc số chia hết cho 3 là: " + tbc);
    }
    else {
        aler("không có số nào chia hết cho 3");
    }