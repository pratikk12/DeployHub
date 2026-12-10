import 'dotenv/config'
import prisma from "./src/config/database.js";

async function testDatabase() {
    try{
        await prisma.$connect();
        console.log("postgresql connected successfully");
        
        const users = await prisma.user.count();
        console.log(`Users in database : ${users}`);
    }catch(error){
        console.error(`Database Connection failed : ${error}`);
    }finally{
        await prisma.$disconnect();
    }
}
testDatabase();