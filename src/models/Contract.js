const mongoose = require('mongoose');


const contractSchema = new mongoose.Schema(
{
property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
price: { type: Number, required: true, min: 0 },
status: { type: String, enum: ['draft', 'signed', 'completed', 'cancelled'], default: 'draft' }
},
{ timestamps: true }
);


module.exports = mongoose.model('Contract', contractSchema, '93579617_contracts');