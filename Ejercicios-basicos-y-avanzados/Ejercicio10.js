const numbers = [12, 43, 23, 21, 9, 8, 76, 54, 32, 1];

function average(numberList){
    let suma = 0; 

    for ( let i = 0; i< numberList.length; i++){
        suma += numberList[i];
    }
    return suma/ numberList.length;

}

console.log(average(numbers));