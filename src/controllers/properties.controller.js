const { body } = require('express-validator');
const Property = require('../models/Property'); 
const APIFeatures = require('../utils/apiFeatures'); // Import correct

// Validation des champs
const createValidators = [
  body('title').notEmpty().withMessage('Le titre est obligatoire'),
  body('price').isNumeric().withMessage('Le prix doit être un nombre'),
];

// Liste tous les biens
async function list(req, res) {
  try {
    const features = new APIFeatures(Property.find(), req.query)
      .filter()
      .sort()
      .limitFields()
      .paginate();

    const data = await features.query; // Exécute la requête
    res.json({ results: data.length, data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Récupère un bien par ID
async function getOne(req, res) {
  try {
    const prop = await Property.findById(req.params.id)
      .populate('owner', 'name email')
      .populate('agent');

    if (!prop) return res.status(404).json({ message: 'Bien non trouvé' });
    res.json(prop);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Crée un bien
async function create(req, res) {
  try {
    const prop = await Property.create(req.body);
    res.status(201).json(prop);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// Met à jour un bien
async function update(req, res) {
  try {
    const prop = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!prop) return res.status(404).json({ message: 'Bien non trouvé' });
    res.json(prop);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// Mise à jour partielle
async function partial(req, res) {
  try {
    const prop = await Property.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
    if (!prop) return res.status(404).json({ message: 'Bien non trouvé' });
    res.json(prop);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// Supprime un bien
async function remove(req, res) {
  try {
    const prop = await Property.findByIdAndDelete(req.params.id);
    if (!prop) return res.status(404).json({ message: 'Bien non trouvé' });
    res.json({ message: 'Supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { list, getOne, create, update, partial, remove, createValidators };
