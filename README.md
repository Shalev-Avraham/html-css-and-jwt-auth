# HTML/CSS Layouts and JWT Authentication with Express

## Part 1: HTML and CSS
Page layouts built from the course slides ([`slide35.html`](slide35.html) to [`slide68.html`](slide68.html)), with their stylesheets: semantic structure, the box model, and layout with CSS.

## Part 2: Token-based authentication ([`jwt_exercise/`](jwt_exercise))
An Express server that protects an API route with **JSON Web Tokens**:

1. `POST /login` checks the credentials and returns a signed token.
2. The client sends `Authorization: Bearer <token>` on later requests.
3. The `isLoggedIn` middleware verifies the signature. It answers `403` when there is no token and `401` when the token is invalid.

```bash
cd jwt_exercise
npm install
node app.js
```

> The signing key and the demo user are hard-coded because this is a classroom exercise. In a real service the key would come from an environment variable or a secret manager, and passwords would be hashed.

Screenshots are in [`proof/`](proof).
