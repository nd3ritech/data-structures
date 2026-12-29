function fibonacci(n) {
    const fib = [0, 1];
    for (let i = 0; i < n ; i++){
        fib.push(fib[i] + fib[i + 1]);
    }

    return fib;
}

console.log(fibonacci(10));