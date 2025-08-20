const { body } = require('express-validator');
const Visit = require('../models/Visit');
const APIFeatures = require('../utils/apiFeatures');


const createValidators = [
body('property').notEmpty(),
body('client').notEmpty(),
body('date').isISO8601().toDate(),
];


async function list(req, res) {
const features = new APIFeatures(
Visit.find().populate('property').populate('client', 'name email').populate('agent'),
req.query
)
.filter()
.sort()
.limitFields()
.paginate();
const data = await features.query;
res.json({ results: data.length, data });
}


async function getOne(req, res) {
const visit = await Visit.findById(req.params.id).populate('property').populate('client', 'name email').populate('agent');
if (!visit) return res.status(404).json({ message: 'Visite non trouvée' });
res.json(visit);
}


async function create(req, res) {
const visit = await Visit.create(req.body);
res.status(201).json(visit);
}


async function update(req, res) {
const visit = await Visit.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
if (!visit) return res.status(404).json({ message: 'Visite non trouvée' });
res.json(visit);
}


async function partial(req, res) {
const visit = await Visit.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
if (!visit) return res.status(404).json({ message: 'Visite non trouvée' });
res.json(visit);
}


async function remove(req, res) {
const visit = await Visit.findByIdAndDelete(req.params.id);
if (!visit) return res.status(404).json({ message: 'Visite non trouvée' });
res.json({ message: 'Supprimé' });
}


module.exports = { list, getOne, create, update, partial, remove, createValidators };