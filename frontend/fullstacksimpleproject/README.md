



firstly 


npm create vite@latest
enter in that project folder
npm i
npm run dev

npm i axios 


// apan ek specific local host port handle karta veles inside a axios 
// suppose ekadi ouside env port configure houn asalla in our projecct
// then what we have to do is 
// use proxy inside vite.config.js
// what is does is 
// naki sirf append karta hai axios ki mentioned path ko
// also signifies that
// the local host port it is currently serving right now in its computer 
// is actually our port mentioned proxy
// so no any diff  env port is assumed as same local host port inside proxy 

// whenever we have to connected frontend and backend 
// and we are running our frontend project 
// we have to keep our backend port listening 
// and then run frontend project
// so at th

Wait for Server listening on port 3000, then refresh the frontend. I had started the backend briefly to test the proxy and stopped it afterward, so it isn’t currently running.

