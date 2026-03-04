const express = require('express');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const studentRoutes = require('./routes/student');

const app = express();
const port = 3000;


app.use(logger);
app.use(express.json()); 
app.use('/api/students', studentRoutes); 


app.use((req, res) => {
    res.status(404).send('Route not found.');
});


app.use(errorHandler);


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});