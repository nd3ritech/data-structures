function insertion_sort(bucket){
    for (let i = 1 ; i< bucket.length ; i++){
        let key = bucket[i];
        let j = i-1;

        while (j >= 0 && bucket [j] > key ){
            bucket[j+ 1]=  bucket[j];
            j--;
        }

        bucket[j+1 ] = key;

    }
}


