const mongoose = require('mongoose');


const propertySchema = new mongoose.Schema(
{
title: { type: String, required: true, trim: true },
description: { type: String, trim: true },
price: { type: Number, required: true, min: 0 },
location: { type: String, required: true, trim: true },
type: { type: String, enum: ['maison', 'appartement', 'terrain'], required: true },
owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
agent: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent' },
images: [{ type: String }]
},
{ timestamps: true }
);


module.exports = mongoose.model('Property', propertySchema, '93579617_properties');