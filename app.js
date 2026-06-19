require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const requestLogger =
    require('./middleware/requestLogger');

const productRoutes =
    require('./routes/products');

const app = express();

app.use(express.json());

app.use(requestLogger);

mongoose.connect(
    process.env.MONGO_URI
)
.then(() => {

    console.log(
        'MongoDB connected'
    );

})
.catch(error => {

    console.log(error);

});

app.use(
    '/products',
    productRoutes
);

app.listen(
    process.env.PORT,
    () => {

        console.log(
            `Server started on port ${process.env.PORT}`
        );

    }
);