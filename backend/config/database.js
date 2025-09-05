const mongoose = require("mongoose");

const connectDatabase = () => {
    mongoose
        .connect(process.env.MONGO_URI)
        .then(() => console.log("DB Connected"))
        .catch(err => {
            console.error("Failed to connect to the database:", err.message);
        });
}

module.exports = connectDatabase;