const mongoose = require('mongoose');


module.exports = async function connectDB() {
const uri = process.env.DB_URI;
if (!uri) {
console.error(' DB_URI manquant dans .env');
process.exit(1);
}
try {
await mongoose.connect(uri, { dbName: 'evaluation_finale' });
console.log(' MongoDB connecté');
} catch (err) {
console.error('Erreur connexion MongoDB:', err.message);
process.exit(1);
}
};