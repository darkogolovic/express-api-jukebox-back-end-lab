const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')
dotenv.config()
const trackRouter = require('./controllers/track')

const app = express();

app.use(cors())
mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.use(express.json());


app.use('/tracks',trackRouter)

app.listen(3000,()=>{
    console.log(`Server listening on port 3000`)
})