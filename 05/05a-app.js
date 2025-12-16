import {use, start} from "./05a-httpFramework.js";
import {readFile, writeFile} from "fs";

use("index.html", function(request, response){
    response.write(`
        <html>
            <head>
                <title>hello!</title>
            </head>
            <body>
                <b>Hello!</b>
                <img src='./file/x.jpg'>
            </body>
        </html>
    `);
    response.end();
});

start();

