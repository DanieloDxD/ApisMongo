const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());

const mongo = require('./connection-mongo');

async function obtenerMediciones(req, res) {
    try {
        const listaMediciones = await mongo.dht11.find({});
        res.json(listaMediciones); 
        console.log("Mediciones obtenidas exitosamente.");
    } catch (error) {
        console.error("Error al obtener datos:", error);
    }
}

async function obtenerMedicionesId(req, res) {
    try {
        const id = req.params.id;
        const medicion = await mongo.dht11.findOne({ _id: id }); 
        res.json(medicion); 
        console.log(`Medición con ID ${id} obtenida exitosamente.`);
    } catch (error) {
        console.error("Error al obtener datos:", error);
    }
}

async function insertarMediciones(req, res) {
    try {
        const nuevaMedicion = req.body;
        const resultado = await mongo.dht11.create(nuevaMedicion);
        res.json(resultado); 
        console.log("Medición insertada exitosamente.");
    } catch (error) {
        console.error("Error al insertar datos:", error);   
    }
}

async function actualizarMediciones(req, res) {
    try {
        const id = req.params.id;
        const datosActualizados = req.body;
        const resultado = await mongo.dht11.updateMany(
            { _id: id },
            { $set: datosActualizados }
        );
        res.json(resultado);
        console.log(`Medición con ID ${id} actualizada exitosamente.`);
    } catch (error) {
        console.error("Error al actualizar datos:", error);
    }
}

async function eliminarMediciones(req, res) {
    try {
        const id = req.params.id;
        const resultado = await mongo.dht11.deleteOne({ _id: id });
        res.json(resultado);
        console.log(`Medición con ID ${id} eliminada exitosamente.`);
    } catch (error) {
        console.error("Error al eliminar:", error);
    }
}

//Api para obtener datos sin filtro
app.get("/api/dht11/todos", obtenerMediciones);

app.get("/api/dht11/:id", obtenerMedicionesId);

app.post("/api/dht11/insertar", insertarMediciones);

app.put("/api/dht11/actualizarSensor/:id", actualizarMediciones);

app.delete("/api/dht11/eliminar/:id", eliminarMediciones);

app.listen(3000, (error) => {
    console.log("Si escucha el puerto 3000");
})
