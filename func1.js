function big3(a,b,c) {
    if(a>b && a>c){
    console.log("a is greatest")
    }
    else if(b>a && b>c){
    console.log("b is greatest")
    }
    else if(c>a && c>b){
    console.log("c is greatest")
    }
    else{
    console.log("same numbers")
    }
}

big3(1,2,3);