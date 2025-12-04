// imports
const express = require("express") //importing express package
const app = express() // creates a express application
require("dotenv").config() // allows us to use the .env variables
const mongoose = require("mongoose") // importing mongoose
const morgan = require("morgan")
const methodOverride = require("method-override")
const Cars = require('./models/cars')





// Middleware
app.use(express.static('public')); //all static files are in the public folder
app.use(express.urlencoded({ extended: false })); // this will allow us to see the data being sent in the POST or PUT
app.use(methodOverride("_method")); // Changes the method based on the ?_method
app.use(morgan("dev")) // logs the requests as they are sent to our sever in the terminal




async function conntectToDB(){ //connection to the database
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}




conntectToDB() // connect to database








// Routes go here
app.get('/', async (req, res)=>{

    const allCars = await Cars.find()
    console.log(allCars)
    res.render('homepage.ejs' , {allCars})
})

app.get('/cars/new', (req, res)=>{
    res.render('cars/newCar.ejs')
})

app.post('/cars', async (req, res)=>{
    try {
        const newCar = await Cars.create(req.body)
        console.log("Car succesfully logged");   
        res.redirect('cars/new')
    } catch (error) {
        console.log("Car not added to DB" + error);
        res.redirect('/')
    }
})

app.get('/cars/:id', async (req, res)=>{
    const foundCar = await Cars.findById(req.params.id)
    console.log(foundCar);
    res.render('cars/carDetails.ejs', {foundCar})
})

app.get('/cars/:id/edit',async (req, res)=>{
    const foundCar = await Cars.findById(req.params.id)
    res.render('cars/edit.ejs', {foundCar})
})

app.put('/cars/:id', async (req, res)=>{
    const updatedCar = await Cars.findByIdAndUpdate(req.params.id, req.body)
    res.redirect('/cars/' + updatedCar._id)
})

app.delete('/cars/:id', async (req, res)=>{
    const deleteCar = await Cars.findByIdAndDelete(req.params.id)
    res.redirect('/')
})


















app.listen(3000,()=>{
    console.log('App is running on port 3000')
}) // app will be waiting for requests on port 3000