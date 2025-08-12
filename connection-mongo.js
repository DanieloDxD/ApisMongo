const mongoose = require("mongoose");
require ('dotenv').config();

//variable de conexion
const mongoUrl=process.env.MONGO_URL;
mongoose.connect(mongoUrl);

const dht11Schema = new mongoose.Schema({
    temperatura:Number,
    humedad:Number

},{ versionKey: false});

module.exports={
    dht11: mongoose.model("Dht11", dht11Schema) // ahi va el nombre de la coleccion como esta en atlas
}