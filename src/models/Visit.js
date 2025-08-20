const mongoose = require('mongoose');


const visitSchema = new mongoose.Schema(
{
property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
agent: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent' },
date: { type: Date, required: true },
status: { type: String, enum: ['pending', 'confirmed', 'done', 'cancelled'], default: 'pending' },
notes: { type: String, trim: true }
},
{ timestamps: true }
);


module.exports = mongoose.model('Visit', visitSchema, '93579617_visits');