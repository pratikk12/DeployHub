require('dotenv').config();
app = require('./src/app');
const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
    console.log(`DeployHub Server is running on port : http://localhost:${PORT}`);
});