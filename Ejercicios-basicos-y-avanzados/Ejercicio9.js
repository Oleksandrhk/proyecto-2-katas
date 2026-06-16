const numbers = [1, 2, 45, 5, 45, 37, 57, 23, 12, 9, 8, 6, 4, 2, 1];

function sumNumbers(numberList) {
    let suma = 0; 
    for (let i = 0; i < numberList.length; i++) {
        suma += numberList[i];
    }
    return suma;
}
console.log(sumNumbers(numbers ));