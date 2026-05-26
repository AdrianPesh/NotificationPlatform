
const { connectDependencies } = require("./config/connectDependencies");


const start = async () => {
    await connectDependencies();

    require("./cache/notificationQueue");

    console.log("Worker service started successfully");


}

start();

