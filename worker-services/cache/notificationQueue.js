const {processNotification} = require("../workers/notificationWorker");

const {Worker} = require("bullmq");

const notificationWorker = new Worker(
    "notifications",
    async(job)=>{
        await processNotification(job.data.notificationId);
    },
    {
        connection:{
            host:process.env.REDIS_HOST,
            port:process.env.REDIS_PORT
        },
        concurrency:5
    }
);

notificationWorker.on("completed",(job)=>{
    console.log(`Job ${job.id} completed`);

});

notificationWorker.on("failed",(job,error)=>{
    console.log(`Job ${job.id} failed:
        ${error.message}
        `);
});

notificationWorker.on("error",error=>{
    console.log(error.message);
});

module.exports = notificationWorker;