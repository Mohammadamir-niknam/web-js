import {createServer} from "http";

let controllers = [];

function start() {

    let myServer = createServer(function (request, response) {

        console.log("request:", request.method, request.url);

        let found = false;
        for (let item of controllers) {
            if ("/" + item.path === request.url) {
                console.log("controller found for:", request.url);
                item.func(request, response);
                found = true;
            }
        }
        if (!found) {
            console.log('controller not found for:', request.url)
        }

    });

    myServer.listen(80);
}

function use(path, func) {
    let item = {
        path: path,
        func: func
    };
    controllers.push(item);
}

export {
    start,
    use
}