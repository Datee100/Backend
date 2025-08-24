const express = require('express');
const userRouter = require('./Routes/userRoutes');

const productRouter = require('./Routes/productRoutes');

const paymentRouter = require('./Routes/paymentRoutes');





const app = express();


app.use(express.json());





app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/payment', paymentRouter );
// app.use('/api/product', productRouter);



module.exports = app;