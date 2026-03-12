function search(a, b) {
    for (let i = 0; i < a.length; i++) {
        if (a[i] === b) {
            return i;
        }
    }
    return "not found";
}

arr = [1,2,3,4,5,6,4,8];
s = 4;
console.log(search(arr, s));