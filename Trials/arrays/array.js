function lowestValue(arr){
    let minVal = arr[0];
    for (let i = 0; i < arr.length; i++){
        if (arr[i] < minVal){
            minVal = arr[i];
        }
    }
    return minVal;
}

console.log(lowestValue([334,,5657,45,56,57,65,75,34,56]))