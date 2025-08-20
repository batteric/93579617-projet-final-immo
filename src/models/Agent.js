const mongoose = require('mongoose');


const agentSchema = new mongoose.Schema(
{
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
agencyName: { type: String, trim: true },
phone: { type: String, trim: true }
},
{ timestamps: true }
);


module.exports = mongoose.model('Agent', agentSchema, '93579617_agents');