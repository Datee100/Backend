const user = [
  { name: "Peter", Age: 5 },
  { name: "Fred", Age: 16 },
  { name: "Amos", Age: 26 },
  { name: "Abas", Age: 11 },
  { name: "Wisdom", Age: 21 }
];

const getAdultUser = (user) => {
  return user.filter(user => user.Age > 18);
}

console.log(getAdultUser(user));



const number =[11,14,8,4,3]
const  doubleNumber=(number) => number.map(item=>item *2);
console.log(doubleNumber(number))



const calculator={add:(x,y)=>x+y,subtract:(x,y)=>x-y,div:(x,y)=>x/y,mult:(x,y)=>x*y,mod:(x,y)=>x%y};
function calculatorResult(x,y) {
    return `Addition Answer: ${calculator.add(x,y)},
    Subtraction Answer: ${calculator.subtract(x,y)}
    Division Answer:${calculator.div(x,y)}
    Multiplication Answer:${calculator.mult(x,y)}
    Modulus Answer:        ${calculator.mod(x,y)}
    
            
}
console.log(calculatorResult(18,2))

const userNames =[{name:"Peter", age:5},{name:"Fred", age:16},{name:"Amos", age:26},{name:"Abaz", age:11}]

function findUser(nameToFind){
    return userNames.find(userNames=>userNames.name===nameToFind)
}
console.log(findUser("john"))
console.log(findUser("Paul"))
console.log(findUser("ofonime")