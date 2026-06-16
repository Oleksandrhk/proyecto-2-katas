const mixedElements = [1, 6, "MArvellous", 8, 10, "JavaScript", 3, "HTML", 2, "CSS", 5];

function averageWord(list){
    let suma = 0; 

    for(let i = 0; i < list.length; i++){
        if(typeof list[i] === "number"){
            suma += list[i];
        }else{
            suma += list[i].length;
        }
    }

    return suma/ list.length;
}


console.log(averageWord(mixedElements));