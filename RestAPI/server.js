const express = require('express');
const app = express();
const myrouter = require('./routes/routes.user')
const router = express.Router();

app.use(express.json())

app.use('/users', myrouter);
//app.use('/admin', myrouter);

app.use('/hello', function(request,response){
    console.log(request.headers)    
    console.log(request.params.prodcust)
    return response.send('Hello');
});

app.use('/hello-demo', function(request,response){
    console.log(request);
    return response.send("hello-demo");
});

router.post('/',function(request, response){    
    response.send("Created");
    console.log(request.body.name);
})

router.delete('/', function(request, response){    
    response.send("Deleted");
})

app.listen(3001, function () {
    console.log("Server Started");
});
