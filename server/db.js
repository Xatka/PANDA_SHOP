const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(
            'mongodb+srv://sasha2004dovnar:kl7WZZzo7YzEDsjt@christmastoys.y13v5.mongodb.net/CARS_DB?retryWrites=true&w=majority&appName=ChristmasToys'
        );
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

module.exports = connectDB;

