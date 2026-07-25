const app=require('./app')
const PORT=3000;
require('dotenv').config()
const connectDB = require('./config/db');
app.listen(PORT,()=>{
    console.log(`server is running on http:??localhost:${PORT}`);
})
connectDB();
