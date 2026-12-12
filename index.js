
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const useRoute = require('./routes/userRoute');
const errorMiddleware = require('./middleware/errorMiddleware');

dotenv.config();

const app = express();

app.use(express.json());

app.use('/api/users', useRoute);

app.get('/health', (req, res) => {
    res.status(200).json({
        message: "Health server started"
    });
});

app.use(errorMiddleware);

const PORT = 3000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.log("MongoDB connection failed: " + err.message);
    });
