import jwt from "jsonwebtoken";

let secret = 'jhgjhgjkhgjhuygiuhio';
let obj = {user: "ali"};

let token = jwt.sign(obj, secret);

console.log("token", token);

let plain = jwt.verify(token, secret);

console.log("plain", plain)

