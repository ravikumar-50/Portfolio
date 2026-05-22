const Skill = require('../models/Skill');
const mockStore = require('../config/mockStore');
const { getDBMode } = require('../config/db');

// @desc    Get all skills
// @route   GET /api/skills
// @access  Public
const getSkills = async (req, res) => {
  try {
    if (getDBMode()) {
      const skills = mockStore.getSkills();
      return res.status(200).json({ success: true, count: skills.length, data: skills });
    } else {
      const skills = await Skill.find();
      return res.status(200).json({ success: true, count: skills.length, data: skills });
    }
  } catch (error) {
    console.error('Error fetching skills:', error);
    return res.status(500).json({ success: false, message: 'Server error while fetching skills' });
  }
};

// @desc    Create new skill
// @route   POST /api/skills
// @access  Private
const createSkill = async (req, res) => {
  try {
    const { name, category, proficiency, icon } = req.body;

    if (!name || !category) {
      return res.status(400).json({ success: false, message: 'Please provide name and category' });
    }

    const skillData = {
      name,
      category,
      proficiency: proficiency !== undefined ? Number(proficiency) : 80,
      icon: icon || ''
    };

    let newSkill;
    if (getDBMode()) {
      newSkill = mockStore.addSkill(skillData);
    } else {
      newSkill = await Skill.create(skillData);
    }

    return res.status(201).json({ success: true, data: newSkill });
  } catch (error) {
    console.error('Error creating skill:', error);
    return res.status(500).json({ success: false, message: 'Server error while creating skill' });
  }
};

// @desc    Update skill
// @route   PUT /api/skills/:id
// @access  Private
const updateSkill = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, proficiency, icon } = req.body;

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (category !== undefined) updateData.category = category;
    if (proficiency !== undefined) updateData.proficiency = Number(proficiency);
    if (icon !== undefined) updateData.icon = icon;

    let updatedSkill;
    if (getDBMode()) {
      updatedSkill = mockStore.updateSkill(id, updateData);
    } else {
      updatedSkill = await Skill.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
    }

    if (!updatedSkill) {
      return res.status(404).json({ success: false, message: 'Skill not found' });
    }

    return res.status(200).json({ success: true, data: updatedSkill });
  } catch (error) {
    console.error('Error updating skill:', error);
    return res.status(500).json({ success: false, message: 'Server error while updating skill' });
  }
};

// @desc    Delete skill
// @route   DELETE /api/skills/:id
// @access  Private
const deleteSkill = async (req, res) => {
  try {
    const { id } = req.params;
    let deleted = false;

    if (getDBMode()) {
      deleted = mockStore.deleteSkill(id);
    } else {
      const skill = await Skill.findById(id);
      if (skill) {
        await Skill.deleteOne({ _id: id });
        deleted = true;
      }
    }

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Skill not found' });
    }

    return res.status(200).json({ success: true, message: 'Skill deleted successfully' });
  } catch (error) {
    console.error('Error deleting skill:', error);
    return res.status(500).json({ success: false, message: 'Server error while deleting skill' });
  }
};

module.exports = {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill
};
