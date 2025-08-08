const express = require('express')
const app = express()
const port = 3000

app.use(express.json())

// For GET request to /Post (browser access)
app.get('/', (req, res) => {
    res.send('Use Get method')
})

// For POST request to /Post (API access)
app.post('/Data', (req, res) => {
    res.json({
        message: 'Data received via POST',
        Data: req.body
    })
})

app.put('/update', (req, res) => {
    res.json({
        message: 'Data updated',
        Data: req.body
    })
})

app.delete('/delete', (req, res) => {
    res.json({
        message: 'Data deleted',
        Data: req.body
    })
})

app.get('/users/:id', (req, res) => {
    res.json({ message: `user ID is ${req.params.id}` });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})