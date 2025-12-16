let fs = require('fs');
let inputs = process.argv.slice(3);
let command = process.argv[2];

console.log("command is:", command);
console.log("inputs are:", inputs);
console.log("------------------------");

function router(){
    let found = false;
    for(item of controllers){
        if(item.command === command){
            item.func(inputs);
            found = true;
        }
    }
    if(! found){
        console.log('command not found.')
    }
}




// framework code
//----------------------------------------------
// application code (controllers)




let controllers = [
    {
        command: "sum",
        func: function(x){
            console.log(Number(x[0]) + Number(x[1]));
        }
    },
    {
        command: "minus",
        func: function(x){
            console.log(Number(x[0]) - Number(x[1]));
        }
    },
    {
        command: "print",
        func: function(x){
            let obj = {
                name: x[0],
                family: x[1],
                age: x[2]
            }
            console.log("your object is:", obj);
        }
    },
    {
        command: "print2",
        func: function(x){
            let obj = {
                name: x[0],
                family: x[1],
                age: x[2]
            }
         
            for(let key in obj){
                console.log('salam:', obj[key]);
            }            
            
        }
    },
    {
        command: "print3",
        func: function(x){
            let text = 'salam';
            xxx(x, text);           
            
        }
    },
    {
        command: "print4",
        func: function(x){
            let text = 'salam';
            console.log(yyy(x, text));
                    
            
        }
    },
    {
        command: "write",
        func: function(x){
            let body = yyy('salam');

            console.log('a', typeof body, body);
            body = JSON.stringify(body);
            console.log('b', typeof body, body);
        
            console.log(1);
            fs.writeFile('./data.txt', body, function(err){
                console.log(2, err);
                if(err){
                    console.log('file NOT saved.');
                }
                else{
                    console.log('file saved.');
                }
                console.log('file saved.');
            });
            console.log(3);
        
                    
            
        }
    },
    {
        command: "read",
        func: function(x){
            fs.readFile('./data.txt', {encoding: 'utf8'}, function(err, body){
                if(err){
                    if(err.code === 'ENOENT'){
                        console.log('File not found');
                    }
                    else{
                        console.log('read error', err);
                    }
                }
                else{
                    console.log('file opened: ', body);
                }
            });                   
            
        }
    },
    {
        command: "append",
        func: function(x){
            fs.appendFile('./data.txt', inputs[0], function(err){
                if(err){
                    console.log('err', err);
                }
                else{
                    console.log('file appended.');
                }
            });
                            
            
        }
    },
    {
        command: "createRecord",
        func: function(x){
            let obj = {
                name: x[0],
                family: x[1],
                email: x[2]
            }
            fs.readFile('./data.json', {encoding: 'utf8'}, function(err, body){
                if(err){
                    if(err.code === 'ENOENT'){
                        console.log('read error: File not found');
                    }
                    else{
                        console.log('read error:', err);
                    }
                }
                else{
                    body = JSON.parse(body);
                    body.records.push(obj);
                    body = JSON.stringify(body);
        
                    fs.writeFile('./data.json', body, function(err){
                        if(err){
                            console.log('err', err);
                        }
                        else{
                            console.log('createRecord done.');
                        }
                    });
                }
            });
                    
            
        }
    },
    {
        command: "updateRecord",
        func: function(x){
            let obj = {
                name: x[1],
                family: x[2],
                email: x[3]
            }
            fs.readFile('./data.json', {encoding: 'utf8'}, function(err, body){
                if(err){
                    if(err.code === 'ENOENT'){
                        console.log('read error: File not found');
                    }
                    else{
                        console.log('read error:', err);
                    }
                }
                else{
                    body = JSON.parse(body);
        
                    for(let i=0; i<body.records.length; i++){
                        if(body.records[i].name === x[0]){
                            body.records[i] = obj;
                            break;
                        }
                    }
        
                    body = JSON.stringify(body);
        
                    fs.writeFile('./data.json', body, function(err){
                        if(err){
                            console.log('err', err);
                        }
                        else{
                            console.log('updateRecord done.');
                        }
                    });
                }
            });
                    
            
        }
    }
];

router();

function xxx(x, asghar){
    let obj = {
        name: x[0],
        family: x[1],
        age: x[2]
    }
 
    for(let key in obj){
        console.log(asghar, obj[key]);
    }
}

function yyy(x, asghar){
    let obj = {
        name: x[0],
        family: x[1],
        age: x[2]
    }
 
    let newObj = {};
    for(let key in obj){
        newObj[key] = asghar + ' ' + obj[key]
    }
    return newObj;
}