const avengers = [
    "Hulk",
    "Thor",
    "Iron Man",
    "Captain A",
    "Black Widow",
    "Hawkeye",
    "scarlet witch",
    "Vision",
    "Falcon",
    "War Machine",
    "Spider"
];

function findLongestWord(stringList) {
    let masLarga= stringList[0];
    for( let i = 1; i < stringList.length; i++) {
        if (stringList[i].length > masLarga.length) {
            masLarga = stringList[i];
        }
    }
    return masLarga;
}

console.log(findLongestWord(avengers));