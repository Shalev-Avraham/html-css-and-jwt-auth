const express = require('express');
const app = express();
const jwt = require("jsonwebtoken");

app.use(express.json());
app.use(express.static('public'));

const key = "Some super secret key shhhhhhhhhhhhhhhhh!!!!!";

// Secret data handler for authenticated users
const index = (req, res) => {
    res.json({ data: 'secret data' });
};

// Middleware to verify if the user is logged in
const isLoggedIn = (req, res, next) => {
    if (req.headers.authorization) {
        const token = req.headers.authorization.split(" ")[1];
        try {
            const data = jwt.verify(token, key);
            console.log('The logged in user is: ' + data.username);
            return next();
        } catch (err) {
            return res.status(401).send("Invalid Token");
        }
    } else {
        return res.status(403).send('Token required');
    }
};

// Login processor verifying hardcoded credentials
const processLogin = (req, res) => {
    if (req.body.username == 'guest' && req.body.password == '123456') {
        const data = { username: req.body.username };
        const token = jwt.sign(data, key);
        res.status(201).json({ token });
    } else {
        res.status(404).send('Invalid username and/or password');
    }
};

app.post('/login', processLogin);
app.get('/', isLoggedIn, index);

// Server listens on port 89 as instructed
app.listen(89);