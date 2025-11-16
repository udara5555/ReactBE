const { Router } = require('express');
const app = require('./app');
const port = 3001;
const host = '127.0.0.1';
const mongoose = require('mongoose');
const router = require('./router');

const uri = 'mongodb+srv://udarachathurangamd:141480033@cluster0.uqzn3kd.mongodb.net/?appName=Cluster0';

const connect = async () => {
    try {
        await mongoose.connect(uri);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
};

connect();

const server = app.listen(port, host, () => {
    console.log(`Server running at http://${host}:${port}/`);
});

app.use('/api',router);