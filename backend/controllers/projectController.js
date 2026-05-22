const Project = require('../models/Project');
const mockStore = require('../config/mockStore');
const { getDBMode } = require('../config/db');

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
const getProjects = async (req, res) => {
  try {
    if (getDBMode()) {
      const projects = mockStore.getProjects();
      // Sort projects by order ascending
      const sorted = [...projects].sort((a, b) => a.order - b.order);
      return res.status(200).json({ success: true, count: sorted.length, data: sorted });
    } else {
      const projects = await Project.find().sort({ order: 1 });
      return res.status(200).json({ success: true, count: projects.length, data: projects });
    }
  } catch (error) {
    console.error('Error fetching projects:', error);
    return res.status(500).json({ success: false, message: 'Server error while fetching projects' });
  }
};

// @desc    Create new project
// @route   POST /api/projects
// @access  Private
const createProject = async (req, res) => {
  try {
    const { title, description, tags, githubLink, liveLink, image, category, order } = req.body;

    if (!title || !description || !tags) {
      return res.status(400).json({ success: false, message: 'Please provide title, description, and tags' });
    }

    const projectData = {
      title,
      description,
      tags: Array.isArray(tags) ? tags : tags.split(',').map(tag => tag.trim()),
      githubLink,
      liveLink,
      image: image || undefined,
      category: category || 'all',
      order: order || 0
    };

    let newProject;
    if (getDBMode()) {
      newProject = mockStore.addProject(projectData);
    } else {
      newProject = await Project.create(projectData);
    }

    return res.status(201).json({ success: true, data: newProject });
  } catch (error) {
    console.error('Error creating project:', error);
    return res.status(500).json({ success: false, message: 'Server error while creating project' });
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, tags, githubLink, liveLink, image, category, order } = req.body;

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (tags !== undefined) {
      updateData.tags = Array.isArray(tags) ? tags : tags.split(',').map(tag => tag.trim());
    }
    if (githubLink !== undefined) updateData.githubLink = githubLink;
    if (liveLink !== undefined) updateData.liveLink = liveLink;
    if (image !== undefined) updateData.image = image;
    if (category !== undefined) updateData.category = category;
    if (order !== undefined) updateData.order = order;

    let updatedProject;
    if (getDBMode()) {
      updatedProject = mockStore.updateProject(id, updateData);
    } else {
      updatedProject = await Project.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
    }

    if (!updatedProject) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    return res.status(200).json({ success: true, data: updatedProject });
  } catch (error) {
    console.error('Error updating project:', error);
    return res.status(500).json({ success: false, message: 'Server error while updating project' });
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    let deleted = false;

    if (getDBMode()) {
      deleted = mockStore.deleteProject(id);
    } else {
      const project = await Project.findById(id);
      if (project) {
        await Project.deleteOne({ _id: id });
        deleted = true;
      }
    }

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    return res.status(200).json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    return res.status(500).json({ success: false, message: 'Server error while deleting project' });
  }
};

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject
};
