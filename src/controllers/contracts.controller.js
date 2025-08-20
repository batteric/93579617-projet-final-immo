const { body } = require('express-validator');
const Contract = require('../models/Contract'); // Assure-toi que ce modèle existe

// Liste tous les contrats
async function list(req, res) {
  try {
    const contracts = await Contract.find();
    res.json({ results: contracts.length, data: contracts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Récupère un contrat par ID
async function getOne(req, res) {
  try {
    const contract = await Contract.findById(req.params.id);
    if (!contract) return res.status(404).json({ message: 'Contrat non trouvé' });
    res.json(contract);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Crée un nouveau contrat
async function create(req, res) {
  try {
    const contract = await Contract.create(req.body);
    res.status(201).json(contract);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Met à jour complètement un contrat
async function update(req, res) {
  try {
    const contract = await Contract.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!contract) return res.status(404).json({ message: 'Contrat non trouvé' });
    res.json(contract);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Mise à jour partielle
async function partial(req, res) {
  try {
    const contract = await Contract.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
    if (!contract) return res.status(404).json({ message: 'Contrat non trouvé' });
    res.json(contract);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Supprime un contrat
async function remove(req, res) {
  try {
    const contract = await Contract.findByIdAndDelete(req.params.id);
    if (!contract) return res.status(404).json({ message: 'Contrat non trouvé' });
    res.json({ message: 'Supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Validators pour créer un contrat
const createValidators = [
  body('title').notEmpty().withMessage('Le titre est requis'),
  body('price').isNumeric().withMessage('Le prix doit être un nombre')
];

module.exports = { list, getOne, create, update, partial, remove, createValidators };
