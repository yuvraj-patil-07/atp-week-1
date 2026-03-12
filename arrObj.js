const employees = [
  {
    eno: 101,
    name: "Ravi",
    marks: [78, 82, 91],
  },
  {
    eno: 102,
    name: "Bhanu",
    marks: [65, 70, 68],
  },
  {
    eno: 103,
    name: "Sneha",
    marks: [88, 92, 95],
  },
  {
    eno: 104,
    name: "Kiran",
    marks: [55, 60, 58],
  },
  {
    eno: 105,
    name: "Anitha",
    marks: [90, 85, 87],
  },
];


//inserting new element at 2nd position
employees.splice(1,0,{eno:106,name:"pranay",marks:[23,23,34]})
console.log(employees)

//Removing an emp with name "Kiran"
let indexOfK
for(let e of employees){
    if(e.name==="Kiran"){
        indexOfK=employees.indexOf(e)
    }
}
employees.splice(indexOfK,1)
console.log(employees)

//change the last marks 95 to 75 of emp "Sneha"
let indexOfS
for(let e of employees){
    if(e.name=="Sneha"){
        for(let i in e.marks){
            if(e.marks[i]==95){
                e.marks[i]=75
            }
        }
    }
}
console.log(employees)  