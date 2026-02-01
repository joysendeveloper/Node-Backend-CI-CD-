const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log(`[PID ${process.pid}] ${req.method} ${req.url}`);
    next();
});

app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to Product API');
});

app.use((req, res, next) => {
    console.log(`Request: ${req.method} ${req.url} handled by PID ${process.pid}`);
    next();
});

// Move routes after logging? No, logging should be first.
// I will just add logging at the top.


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
