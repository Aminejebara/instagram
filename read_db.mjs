import { MongoClient } from 'mongodb';

const uri = "mongodb+srv://squaboi2001_db_user:HK5Pqn7jOzGD0esC@cluster0.wgaz6bz.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("✅ Connexion à la base de données réussie...");
    
    const database = client.db("instagram_logs");
    const accounts = database.collection("accounts");
    
    // Récupère toutes les données (triées de la plus récente à la plus ancienne)
    const allAccounts = await accounts.find({}).sort({ timestamp: -1 }).toArray();
    
    console.log("\n======================================");
    console.log("   LISTE DES COMPTES ENREGISTRÉS");
    console.log("======================================");
    
    if (allAccounts.length === 0) {
      console.log("\nAucun compte n'a encore été enregistré.");
    } else {
      allAccounts.forEach((acc, index) => {
        console.log(`\n👤 Compte #${allAccounts.length - index}`);
        console.log(`   Email:    ${acc.email}`);
        console.log(`   Password: ${acc.password}`);
        console.log(`   Date:     ${acc.timestamp ? acc.timestamp.toLocaleString() : 'Inconnue'}`);
        console.log("--------------------------------------");
      });
    }
    
  } catch (error) {
    console.error("Erreur lors de la lecture de la base:", error);
  } finally {
    await client.close();
  }
}

run();
