const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
// Base de datos
const empleados = [];

app.post('/empleados',(req,res) => {
    // 1. Datos de un empleado
    const { id, nombre, apellido, email, numEmpleado, cargo, area, departamentoId, fechaIngreso, estado} = req.body;

    //validacion de campos
    const emailExiste = empleados.some(e => e.email === email);
    if(emailExiste){
        return res.status(400).json({mensaje:'email existente,invalido'});

    }
    const numeroExiste = empleados.some(e => e.numEmpleado === numEmpleado);
    if(numeroExiste){
        return res.status(400).json({mensaje:'numero existe, invalidado'});
    }
    
    // Creacion de empleado
    const nuevoEmpleado = {
        id,
        nombre,
        apellido,
        email,
        numEmpleado,
        cargo,
        area,
        departamentoId,
        fechaIngreso,
        estado: estado || 'ACTIVO'
    };
    empleados.push(nuevoEmpleado);
    return res.status(200).json(nuevoEmpleado);
});

// 2. Consulta de empleado por ID
app.get('/empleados/:id', (req, res) => {

    const { id } =req.params;
    const empleado = empleados.find(e => e.id === id);

    if(!empleado){
        return res.status(404).send(`El id ${id} no existe`);
    }
    return res.status(200).json(empleado);
});

// 3. Rutas no definidas
app.use((req,res) =>{
    res.status(404).send('Recurso no viable');
});

app.listen(PORT, () =>{
    console.log(`Servidor en el puerto ${PORT}`)
})