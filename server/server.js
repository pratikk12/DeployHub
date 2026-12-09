const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res)=>{
    res.send('DeployMyProject server has setup')
});

app.listen(port, ()=>{
    console.log(`Server is running on port : http://localhost:${port}`);
});