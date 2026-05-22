const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Programming', 'Frontend', 'Backend', 'Databases', 'Tools', 'Core Strengths'],
    trim: true
  },
  proficiency: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
    default: 80
  },
  icon: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Skill', SkillSchema);
