let fs = require('fs');
let inputs = process.argv.slice(3);
let command = process.argv[2];

console.log("command is:", command);
console.log("inputs are:", inputs);
console.log("------------------------");

if(command == "sum"){
    console.log(Number(inputs[0]) + Number(inputs[1]));
}
else if(command == "minus"){
    console.log(Number(inputs[0]) - Number(inputs[1]));
}
else if(command == "print"){
    let obj = {
        name: inputs[0],
        family: inputs[1],
        age: inputs[2]
    }
 
    // let obj = {};
    // obj['name'] = inputs[0];
    // obj['family'] = inputs[1];
    // obj['age'] = inputs[2];

    console.log("your object is:", obj);

}
else if(command == "print2"){
    let obj = {
        name: inputs[0],
        family: inputs[1],
        age: inputs[2]
    }
 
    for(let key in obj){
        console.log('salam:', obj[key]);
    }
}
else if(command == "print3"){
    let text = 'salam';
    xxx(text);
}
else if(command == "print4"){
    let text = 'salam';
    console.log(yyy(text));
}
else if(command === 'write'){
    let body = yyy('salam');

    console.log(1, typeof body, body);
    body = JSON.stringify(body);
    console.log(2, typeof body, body);

    
    fs.writeFile('./data.txt', body, function(){
        console.log('file saved.');
    });

}
else {
    console.log("command not found.")
}


function xxx(asghar){
    let obj = {
        name: inputs[0],
        family: inputs[1],
        age: inputs[2]
    }
 
    for(let key in obj){
        console.log(asghar, obj[key]);
    }
}

function yyy(asghar){
    let obj = {
        name: inputs[0],
        family: inputs[1],
        age: inputs[2]
    }
 
    let newObj = {};
    for(let key in obj){
        newObj[key] = asghar + ' ' + obj[key]
    }
    return newObj;
}