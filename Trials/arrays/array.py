def lowestValue(arr):
    minVal = arr[0]

    for i in range(1, len(arr)):
        if minVal > arr[i]:
            minVal = arr[i]
    return minVal

arr = [978,3454,324,5634,667,34,63,]
print(lowestValue(arr))
