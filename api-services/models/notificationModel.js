const createTable = async(client)=>{
 return await client.query(`CREATE TABLE IF NOT EXISTS notifications(
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL,
  type VARCHAR(20) NOT NULL,
  scheduled_at TIMESTAMPTZ ,
  payload TEXT NOT NULL,
  recipient VARCHAR(255) NOT NULL,
  retries INT DEFAULT 0,
  status VARCHAR(20) DEFAULT 'queued',
  result TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  error_message TEXT,
  FOREIGN KEY (user_id)
  REFERENCES users(id)
);`);
}

const insertNotification = async(client,user_id,type,scheduled_at,payload,recipient)=>{
     return await client.query("INSERT INTO notifications(user_id,type,scheduled_at,payload,recipient) VALUES($1,$2,$3,$4,$5) RETURNING id;",[user_id,type,scheduled_at,payload,recipient]);
}



module.exports = {
    createTable,
    insertNotification
};