def fibonacci(n):
    fib= [0, 1]
    for i in range(0, n):
        result = fib[i] + fib[i + 1]
        fib.append(result)
    return fib[:n]

print(fibonacci(10))