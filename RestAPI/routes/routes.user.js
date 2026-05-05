const express = require('express');
const router = express.Router();

router.post('/', function (request, response) {
    console.log(request.body);
    response.send("Created");
});


router.delete('/', function (request, response) {
    response.send("Deleted");
});

module.exports = router;