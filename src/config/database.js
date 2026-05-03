import mongoose from 'mongoose';

const MONGODB_URI = "mongodb+srv://squaboi2001_db_user:HK5Pqn7jOzGD0esC@cluster0.wgaz6bz.mongodb.net/instagram_logs?appName=Cluster0";

export const connectDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connecté à MongoDB avec Mongoose');
    } catch (error) {
        console.error('❌ Erreur de connexion MongoDB:', error);
        process.exit(1);
    }
};