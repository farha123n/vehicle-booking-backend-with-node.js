import dotenv from 'dotenv';
import path from 'path';

// Load .env
dotenv.config({ path: path.join(process.cwd(), '.env') });
console.log("Loaded .env from:", path.join(process.cwd(), ".env"));

const config = {
    connection_str: process.env.CONNECTION_STRING ||`postgresql://neondb_owner:npg_5PDOEmtXnxy6@ep-cool-flower-a8ncpr49-pooler.eastus2.azure.neon.tech/neondb?sslmode=require&channel_binding=require`, 
    port: Number(process.env.PORT) || 5000,        
    secret: process.env.JWT_SECRET || 'defaultjwt'  
};

export default config;