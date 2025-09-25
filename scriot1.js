function sayhello(name){
    console.log(`Hello, ${name}`)
}

ask=function(name){
    sayhello(name)
    console.log("how are you")
}

greet=(n)=>{
    ask(n)
    console.log("may name ms")
}

console.log("intro")
greet('surab ')
console.log("end")