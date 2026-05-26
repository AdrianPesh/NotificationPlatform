const kafka = require("./config/kafka");

const consumer = kafka.consumer({
    groupId:"analytics-group"
});
const sleep = function(ms){
    return new Promise(resolve =>{setTimeout(resolve,ms)});
}

const start = async()=>{

   while(true){

      try{

         await consumer.connect();

         await consumer.subscribe({
            topic:"notification.completed"
         });

         await consumer.run({
            eachMessage:async({
               topic,
               partition,
               message
            })=>{

               console.log(
                 
                     message.value.toString()
                  
               );
            }
         });

         console.log(
            "Kafka consumer connected"
         );

         break;

      }catch(error){

         console.log(error.message);

         console.log(
            "Retrying Kafka..."
         );

         await sleep(2000);
      }
   }
}

start();