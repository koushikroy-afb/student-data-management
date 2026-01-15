import express from 'express';
import route from './routes/route.js';
import connectDB from './db/db.js';
import bodyParser from 'body-parser';
const DATABASEURL=process.env.DATABASEURL || 'mongodb://localhost:27017/'
const app=express();
const PORT=3008;


app.set('views', './views');
app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded())

connectDB(DATABASEURL)
app.use('/',route);
app.listen(PORT,()=>{
    console.log(`Server is running : http://localhost:${PORT}`)
})