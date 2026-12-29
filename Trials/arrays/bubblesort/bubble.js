function bubbleSort(arr){
    let n = arr.length;
    for (let i = 0 ; i <  n-1; i++){
        for (let j = 0; j < n-i-1; j++){
            if (arr[j] > arr[j + 1]){
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    return arr;
}

array = [334,5657,45,56,57,65,75,34,56]

console.log(bubbleSort(array))