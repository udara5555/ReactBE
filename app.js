const express=require('express');
const app=express();
const cors=require('cors');
const router=require('./router');

app.use(cors());

app.use(express.urlencoded({ 
    extended: true 
}));

app.use(express.json());

app.use('/api', router);

app.get('/', (req, res) => {
    res.json({ message: 'API available at /api' });
});

module.exports=app;

