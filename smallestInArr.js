let a=[10,23,43,23,13,34]
smallest=a[0]
for(let i=0;i<a.length;i++){
    if(smallest>a[i]){
        smallest=a[i]
    }
}
console.log(smallest)