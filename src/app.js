const express = require('express');
const connectDB = require('./config/db.config');
const userRoutes = require('./routes/user.routes');
const serverConfig = require('./config/server.config');

const app = express();
connectDB();

app.use(express.json()); // Parse incoming JSON requests
app.use('/api/users', userRoutes);

app.listen(serverConfig.PORT, () => {
    console.log(`Server running on port ${serverConfig.PORT}`);
});