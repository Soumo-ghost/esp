const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// NEW CODE: Add this block so the browser sees something!
app.get('/', (req, res) => {
    res.send('<h1>Chalo BSDK</h1><p>Laude esp dekh</p>');
});

app.post('/log', (req, res) => {
    const timestamp = new Date().toLocaleString();
    const status = req.body.status;
    const message = req.body.message;
    
    // Check if data exists
    if (status) {
        console.log(`[${timestamp}] LOG RECEIVED:`);
        console.log(` -> Pin Status: ${status}`);
        console.log(` -> Message:    ${message}`);
        console.log('-----------------------------------');
        res.status(200).send('Log Received');
    } else {
        res.status(400).send('Invalid Data');
    }
});
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});