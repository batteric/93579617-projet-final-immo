const { body } = require('express-validator');
const User = require('../models/User');
const APIFeatures = require('../utils/apiFeatures');

// Validators pour créer un utilisateur
const createValidators = [
  body('name').notEmpty().withMessage('Le nom est obligatoire'),
  body('email').isEmail().withMessage('Email invalide'),
  body('password').isLength({ min: 6 }).withMessage('Le mot de passe doit faire au moins 6 caractères'),
  body('role').optional().isIn(['client', 'agent', 'proprietaire', 'admin']).withMessage('Rôle invalide'),
];

// Liste tous les utilisateurs avec filtrage, tri, pagination
async function list(req, res) {
  try {
    const features = new APIFeatures(User.find(), req.query).filter().sort().limitFields().paginate();
    const data = await features.query;
    res.json({ results: data.length, data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Récupère un utilisateur par ID
async function getOne(req, res) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Crée un utilisateur
async function create(req, res) {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// Met à jour un utilisateur (PUT)
async function update(req, res) {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// Mise à jour partielle (PATCH)
async function partial(req, res) {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// Supprime un utilisateur
async function remove(req, res) {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json({ message: 'Supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Export complet
module.exports = { list, getOne, create, update, partial, remove, createValidators };
