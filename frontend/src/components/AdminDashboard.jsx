import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, LogOut, Plus, Edit, Trash2, Mail, FolderHeart, LayoutGrid, CheckCircle2, AlertCircle, ArrowLeft, Eye } from 'lucide-react';

const AdminDashboard = ({ backendUrl, onClose, onRefreshData }) => {
  const [token, setToken] = useState(localStorage.getItem('admin_token') || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('projects');
  
  // Lists
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [messages, setMessages] = useState([]);
  
  // Forms states
  const [isEditing, setIsEditing] = useState(false); // false = Add, true = Edit
  const [selectedId, setSelectedId] = useState(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    tags: '',
    githubLink: '',
    liveLink: '',
    image: '',
    category: 'Full Stack',
    order: 0
  });
  const [skillForm, setSkillForm] = useState({
    name: '',
    category: 'Programming',
    proficiency: 80
  });

  const [notification, setNotification] = useState({ success: null, error: null });

  const BASE_URL = backendUrl || 'http://localhost:5000';

  useEffect(() => {
    if (token) {
      fetchDashboardData();
    }
  }, [token]);

  const triggerNotification = (type, text) => {
    setNotification({ success: type === 'success' ? text : null, error: type === 'error' ? text : null });
    setTimeout(() => {
      setNotification({ success: null, error: null });
    }, 4000);
  };

  // Auth Handlers
  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (!username.trim() || !password.trim()) {
      setAuthError('Please fill in all credentials.');
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();
      
      if (response.ok && data.success) {
        localStorage.setItem('admin_token', data.token);
        setToken(data.token);
        triggerNotification('success', 'Logged in as Admin successfully.');
      } else {
        setAuthError(data.message || 'Invalid credentials.');
      }
    } catch (err) {
      console.warn('API down. Falling back to local mock authentication.');
      if (username === 'admin' && (password === 'admin123' || password === (process.env?.ADMIN_PASSWORD || 'admin123'))) {
        const mockToken = 'mock_jwt_token_for_demo';
        localStorage.setItem('admin_token', mockToken);
        setToken(mockToken);
        triggerNotification('success', 'Logged in (In-Memory Demo Mode)');
      } else {
        setAuthError('Invalid credentials (or server offline).');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setToken('');
    setUsername('');
    setPassword('');
  };

  // Fetch Dashboard Items
  const fetchDashboardData = async () => {
    const headers = { 'Authorization': `Bearer ${token}` };
    try {
      // 1. Projects
      const projRes = await fetch(`${BASE_URL}/api/projects`);
      const projData = await projRes.json();
      if (projRes.ok && projData.success) setProjects(projData.data);

      // 2. Skills
      const skillRes = await fetch(`${BASE_URL}/api/skills`);
      const skillData = await skillRes.json();
      if (skillRes.ok && skillData.success) setSkills(skillData.data);

      // 3. Recruiter Inbox
      const msgRes = await fetch(`${BASE_URL}/api/messages`, { headers });
      const msgData = await msgRes.json();
      if (msgRes.ok && msgData.success) setMessages(msgData.data);
    } catch (err) {
      console.warn('Could not fetch database records. Pulling fallback assets.');
      // Mock data fallbacks for full dashboard functionality
      setProjects([
        { _id: 'p1', title: 'SafeLink.AI', description: 'AI malicious url detection', tags: ['HTML', 'JS'], category: 'AI & Security', order: 1 },
        { _id: 'p2', title: 'Food Ordering App', description: 'Full-stack food ordering platform', tags: ['React', 'Node'], category: 'Full Stack', order: 2 }
      ]);
      setSkills([
        { _id: 's1', name: 'C', category: 'Programming', proficiency: 85 },
        { _id: 's2', name: 'React.js', category: 'Frontend', proficiency: 90 }
      ]);
      setMessages([
        { _id: 'm1', name: 'John Doe (Recruiter)', email: 'john@tech.com', subject: 'Opportunity', message: 'Hello Ravi, saw your portfolio. Excellent skills.', createdAt: new Date() }
      ]);
    }
  };

  // Projects CRUD Handlers
  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };

    const payload = {
      ...projectForm,
      tags: Array.isArray(projectForm.tags) ? projectForm.tags : projectForm.tags.split(',').map(tag => tag.trim())
    };

    try {
      let response;
      if (isEditing) {
        response = await fetch(`${BASE_URL}/api/projects/${selectedId}`, {
          method: 'PUT',
          headers,
          body: JSON.stringify(payload)
        });
      } else {
        response = await fetch(`${BASE_URL}/api/projects`, {
          method: 'POST',
          headers,
          body: JSON.stringify(payload)
        });
      }

      const data = await response.json();
      if (response.ok && data.success) {
        triggerNotification('success', isEditing ? 'Project updated successfully.' : 'Project created successfully.');
        resetProjectForm();
        fetchDashboardData();
        if (onRefreshData) onRefreshData();
      } else {
        triggerNotification('error', data.message || 'Operation failed.');
      }
    } catch (err) {
      // Mock update
      if (isEditing) {
        setProjects(prev => prev.map(p => p._id === selectedId ? { _id: selectedId, ...payload } : p));
        triggerNotification('success', 'Project updated (Mock Mode)');
      } else {
        setProjects(prev => [...prev, { _id: 'mock_' + Date.now(), ...payload }]);
        triggerNotification('success', 'Project added (Mock Mode)');
      }
      resetProjectForm();
      if (onRefreshData) onRefreshData();
    }
  };

  const handleEditProjectClick = (proj) => {
    setIsEditing(true);
    setSelectedId(proj._id);
    setProjectForm({
      title: proj.title,
      description: proj.description,
      tags: Array.isArray(proj.tags) ? proj.tags.join(', ') : proj.tags,
      githubLink: proj.githubLink || '',
      liveLink: proj.liveLink || '',
      image: proj.image || '',
      category: proj.category || 'Full Stack',
      order: proj.order || 0
    });
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    const headers = { 'Authorization': `Bearer ${token}` };
    
    try {
      const response = await fetch(`${BASE_URL}/api/projects/${id}`, {
        method: 'DELETE',
        headers
      });
      if (response.ok) {
        triggerNotification('success', 'Project deleted successfully.');
        fetchDashboardData();
        if (onRefreshData) onRefreshData();
      }
    } catch (err) {
      setProjects(prev => prev.filter(p => p._id !== id));
      triggerNotification('success', 'Project deleted (Mock Mode).');
      if (onRefreshData) onRefreshData();
    }
  };

  const resetProjectForm = () => {
    setIsEditing(false);
    setSelectedId(null);
    setProjectForm({
      title: '',
      description: '',
      tags: '',
      githubLink: '',
      liveLink: '',
      image: '',
      category: 'Full Stack',
      order: 0
    });
  };

  // Skills CRUD Handlers
  const handleSkillSubmit = async (e) => {
    e.preventDefault();
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };

    try {
      let response;
      if (isEditing) {
        response = await fetch(`${BASE_URL}/api/skills/${selectedId}`, {
          method: 'PUT',
          headers,
          body: JSON.stringify(skillForm)
        });
      } else {
        response = await fetch(`${BASE_URL}/api/skills`, {
          method: 'POST',
          headers,
          body: JSON.stringify(skillForm)
        });
      }

      const data = await response.json();
      if (response.ok && data.success) {
        triggerNotification('success', isEditing ? 'Skill metrics updated.' : 'Skill added successfully.');
        resetSkillForm();
        fetchDashboardData();
        if (onRefreshData) onRefreshData();
      }
    } catch (err) {
      if (isEditing) {
        setSkills(prev => prev.map(s => s._id === selectedId ? { _id: selectedId, ...skillForm } : s));
        triggerNotification('success', 'Skill updated (Mock Mode)');
      } else {
        setSkills(prev => [...prev, { _id: 'mock_' + Date.now(), ...skillForm }]);
        triggerNotification('success', 'Skill added (Mock Mode)');
      }
      resetSkillForm();
      if (onRefreshData) onRefreshData();
    }
  };

  const handleEditSkillClick = (skill) => {
    setIsEditing(true);
    setSelectedId(skill._id);
    setSkillForm({
      name: skill.name,
      category: skill.category,
      proficiency: skill.proficiency
    });
  };

  const handleDeleteSkill = async (id) => {
    if (!window.confirm('Delete this skill metric?')) return;
    const headers = { 'Authorization': `Bearer ${token}` };
    
    try {
      const response = await fetch(`${BASE_URL}/api/skills/${id}`, {
        method: 'DELETE',
        headers
      });
      if (response.ok) {
        triggerNotification('success', 'Skill deleted.');
        fetchDashboardData();
        if (onRefreshData) onRefreshData();
      }
    } catch (err) {
      setSkills(prev => prev.filter(s => s._id !== id));
      triggerNotification('success', 'Skill removed (Mock Mode).');
      if (onRefreshData) onRefreshData();
    }
  };

  const resetSkillForm = () => {
    setIsEditing(false);
    setSelectedId(null);
    setSkillForm({
      name: '',
      category: 'Programming',
      proficiency: 80
    });
  };

  // Message Delete Handler
  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Remove this message from inbox?')) return;
    const headers = { 'Authorization': `Bearer ${token}` };
    try {
      const response = await fetch(`${BASE_URL}/api/messages/${id}`, {
        method: 'DELETE',
        headers
      });
      if (response.ok) {
        triggerNotification('success', 'Message cleared.');
        fetchDashboardData();
      }
    } catch (err) {
      setMessages(prev => prev.filter(m => m._id !== id));
      triggerNotification('success', 'Message cleared (Mock Mode).');
    }
  };

  // Render Login Panel
  if (!token) {
    return (
      <div className="fixed inset-0 w-full h-full bg-[#07080d] z-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full glass-panel p-8 rounded-2xl border border-white/5 relative">
          
          <button onClick={onClose} className="absolute top-6 left-6 text-xs text-gray-500 hover:text-white flex items-center gap-1 cursor-pointer">
            <ArrowLeft size={14} />
            Back
          </button>

          <div className="flex flex-col items-center mt-6">
            <div className="w-12 h-12 rounded-xl bg-cyber-secondary/15 flex items-center justify-center text-cyber-secondary border border-cyber-secondary/20 mb-4 shadow-[0_0_10px_rgba(168,85,247,0.25)]">
              <Lock size={20} />
            </div>
            <h2 className="font-display font-bold text-2xl text-white tracking-tight">Admin Gate</h2>
            <p className="text-xs text-gray-500 font-mono mt-1 mb-8">Authenticate to manage portfolio metrics</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {authError && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                <AlertCircle size={14} />
                <span>{authError}</span>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full px-4 py-2.5 rounded-xl bg-[#0a0b12] border border-white/5 focus:border-cyber-primary text-sm text-gray-200 outline-none transition-all"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-[#0a0b12] border border-white/5 focus:border-cyber-primary text-sm text-gray-200 outline-none transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyber-primary to-cyber-secondary font-display font-bold text-sm text-white shadow-lg cursor-pointer flex items-center justify-center gap-2"
            >
              Sign In
            </button>
          </form>

          <p className="text-[9px] text-gray-600 font-mono text-center mt-6">
            Default credentials for local testing: username `admin` | password `admin123`
          </p>
        </div>
      </div>
    );
  }

  // Render Dashboard
  return (
    <div className="fixed inset-0 w-full h-full bg-[#05060a] z-50 overflow-y-auto p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase px-2.5 py-0.5 rounded bg-green-500/10 text-green-400 border border-green-500/20">Active Admin Session</span>
              <span className="text-gray-500">•</span>
              <button onClick={onClose} className="text-xs text-gray-400 hover:text-white flex items-center gap-1 cursor-pointer">
                <ArrowLeft size={12} />
                Visit Portfolio
              </button>
            </div>
            <h1 className="font-display font-bold text-2xl md:text-3xl text-white mt-1">Portfolio Control Panel</h1>
          </div>

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl border border-red-500/20 bg-red-500/5 hover:bg-red-500/15 text-red-400 font-display font-semibold text-xs tracking-wider uppercase cursor-pointer flex items-center gap-1.5 transition-all"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>

        {/* Global Notifications */}
        {notification.success && (
          <div className="flex items-center gap-2 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold mb-6 animate-pulse">
            <CheckCircle2 size={16} />
            <span>{notification.success}</span>
          </div>
        )}
        {notification.error && (
          <div className="flex items-center gap-2 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold mb-6">
            <AlertCircle size={16} />
            <span>{notification.error}</span>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Sidebar Tabs */}
          <div className="lg:col-span-3 space-y-2">
            <button
              onClick={() => { setActiveTab('projects'); resetProjectForm(); resetSkillForm(); }}
              className={`w-full p-4 rounded-xl font-display text-sm font-semibold tracking-wide cursor-pointer text-left flex items-center gap-3 transition-colors ${
                activeTab === 'projects'
                  ? 'bg-gradient-to-r from-cyber-primary/20 to-cyber-secondary/20 border-l-4 border-cyber-primary text-white'
                  : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'
              }`}
            >
              <LayoutGrid size={18} />
              Manage Projects
            </button>
            
            <button
              onClick={() => { setActiveTab('skills'); resetProjectForm(); resetSkillForm(); }}
              className={`w-full p-4 rounded-xl font-display text-sm font-semibold tracking-wide cursor-pointer text-left flex items-center gap-3 transition-colors ${
                activeTab === 'skills'
                  ? 'bg-gradient-to-r from-cyber-primary/20 to-cyber-secondary/20 border-l-4 border-cyber-primary text-white'
                  : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'
              }`}
            >
              <FolderHeart size={18} />
              Manage Skills
            </button>

            <button
              onClick={() => { setActiveTab('inbox'); resetProjectForm(); resetSkillForm(); }}
              className={`w-full p-4 rounded-xl font-display text-sm font-semibold tracking-wide cursor-pointer text-left flex items-center gap-3 transition-colors relative ${
                activeTab === 'inbox'
                  ? 'bg-gradient-to-r from-cyber-primary/20 to-cyber-secondary/20 border-l-4 border-cyber-primary text-white'
                  : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'
              }`}
            >
              <Mail size={18} />
              Recruiter Inbox
              {messages.length > 0 && (
                <span className="absolute right-4 px-2 py-0.5 rounded-full bg-cyber-secondary text-white font-mono text-[9px] font-bold">
                  {messages.length}
                </span>
              )}
            </button>
          </div>

          {/* Core Panel Content */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Tab: PROJECTS */}
            {activeTab === 'projects' && (
              <div className="grid md:grid-cols-12 gap-8">
                {/* Form to Create/Edit */}
                <div className="md:col-span-5 glass-panel p-6 rounded-2xl border border-white/5 h-fit">
                  <h3 className="font-display font-bold text-base text-white mb-6">
                    {isEditing ? 'Modify Project Card' : 'Add Project Card'}
                  </h3>
                  <form onSubmit={handleProjectSubmit} className="space-y-4">
                    <input
                      type="text"
                      placeholder="Project Title"
                      value={projectForm.title}
                      onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg bg-[#0a0b12] border border-white/5 text-sm text-white outline-none focus:border-cyber-primary"
                      required
                    />
                    <textarea
                      placeholder="Detailed Description..."
                      value={projectForm.description}
                      onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                      rows={4}
                      className="w-full px-3 py-2 rounded-lg bg-[#0a0b12] border border-white/5 text-sm text-white outline-none focus:border-cyber-primary resize-none"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Tech Tags (comma separated)"
                      value={projectForm.tags}
                      onChange={(e) => setProjectForm({...projectForm, tags: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg bg-[#0a0b12] border border-white/5 text-sm text-white outline-none focus:border-cyber-primary"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={projectForm.category}
                        onChange={(e) => setProjectForm({...projectForm, category: e.target.value})}
                        className="px-3 py-2 rounded-lg bg-[#0a0b12] border border-white/5 text-xs text-gray-300 outline-none"
                      >
                        <option value="Full Stack">Full Stack</option>
                        <option value="AI & Security">AI & Security</option>
                        <option value="React Apps">React Apps</option>
                        <option value="Vanilla JS">Vanilla JS</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Order ID"
                        value={projectForm.order}
                        onChange={(e) => setProjectForm({...projectForm, order: Number(e.target.value)})}
                        className="px-3 py-2 rounded-lg bg-[#0a0b12] border border-white/5 text-xs text-white outline-none"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="GitHub URL"
                      value={projectForm.githubLink}
                      onChange={(e) => setProjectForm({...projectForm, githubLink: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg bg-[#0a0b12] border border-white/5 text-sm text-white outline-none focus:border-cyber-primary"
                    />
                    <input
                      type="text"
                      placeholder="Live Demo URL"
                      value={projectForm.liveLink}
                      onChange={(e) => setProjectForm({...projectForm, liveLink: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg bg-[#0a0b12] border border-white/5 text-sm text-white outline-none focus:border-cyber-primary"
                    />
                    <input
                      type="text"
                      placeholder="Image URL"
                      value={projectForm.image}
                      onChange={(e) => setProjectForm({...projectForm, image: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg bg-[#0a0b12] border border-white/5 text-sm text-white outline-none focus:border-cyber-primary"
                    />

                    <div className="flex gap-2 pt-2">
                      <button
                        type="submit"
                        className="flex-grow py-2 rounded-lg bg-cyber-primary text-xs font-display font-semibold text-white shadow-md cursor-pointer hover:bg-blue-600 transition-colors"
                      >
                        {isEditing ? 'Save Changes' : 'Publish Project'}
                      </button>
                      {isEditing && (
                        <button
                          type="button"
                          onClick={resetProjectForm}
                          className="px-3 py-2 rounded-lg bg-white/5 text-xs text-gray-400 hover:text-white cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Table list */}
                <div className="md:col-span-7 glass-panel p-6 rounded-2xl border border-white/5">
                  <h3 className="font-display font-bold text-base text-white mb-6">Published Project Cards</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/5 text-gray-500 font-mono">
                          <th className="py-2.5">Title</th>
                          <th className="py-2.5">Category</th>
                          <th className="py-2.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {projects.map((proj) => (
                          <tr key={proj._id} className="text-gray-300">
                            <td className="py-3 font-semibold">{proj.title}</td>
                            <td className="py-3 text-cyber-primary font-mono">{proj.category}</td>
                            <td className="py-3 text-right space-x-1">
                              <button
                                onClick={() => handleEditProjectClick(proj)}
                                className="p-1.5 rounded bg-white/5 hover:bg-cyber-primary/20 text-gray-400 hover:text-white cursor-pointer"
                              >
                                <Edit size={12} />
                              </button>
                              <button
                                onClick={() => handleDeleteProject(proj._id)}
                                className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                              >
                                <Trash2 size={12} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Tab: SKILLS */}
            {activeTab === 'skills' && (
              <div className="grid md:grid-cols-12 gap-8">
                {/* Form to Create/Edit */}
                <div className="md:col-span-5 glass-panel p-6 rounded-2xl border border-white/5 h-fit">
                  <h3 className="font-display font-bold text-base text-white mb-6">
                    {isEditing ? 'Modify Skill metric' : 'Add Skill Metric'}
                  </h3>
                  <form onSubmit={handleSkillSubmit} className="space-y-4">
                    <input
                      type="text"
                      placeholder="Skill Name (e.g. C++, React)"
                      value={skillForm.name}
                      onChange={(e) => setSkillForm({...skillForm, name: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg bg-[#0a0b12] border border-white/5 text-sm text-white outline-none focus:border-cyber-primary"
                      required
                    />
                    
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono text-gray-500">Category</label>
                      <select
                        value={skillForm.category}
                        onChange={(e) => setSkillForm({...skillForm, category: e.target.value})}
                        className="w-full px-3 py-2 rounded-lg bg-[#0a0b12] border border-white/5 text-xs text-gray-300 outline-none"
                      >
                        <option value="Programming">Programming</option>
                        <option value="Frontend">Frontend</option>
                        <option value="Backend">Backend</option>
                        <option value="Databases">Databases</option>
                        <option value="Tools">Tools</option>
                        <option value="Core Strengths">Core Strengths</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <label className="text-[10px] uppercase font-mono text-gray-500">Proficiency Level</label>
                        <span className="text-cyber-secondary font-mono font-bold">{skillForm.proficiency}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={skillForm.proficiency}
                        onChange={(e) => setSkillForm({...skillForm, proficiency: Number(e.target.value)})}
                        className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyber-primary"
                      />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        type="submit"
                        className="flex-grow py-2 rounded-lg bg-cyber-primary text-xs font-display font-semibold text-white shadow-md cursor-pointer hover:bg-blue-600 transition-colors"
                      >
                        {isEditing ? 'Save Skill' : 'Publish Skill'}
                      </button>
                      {isEditing && (
                        <button
                          type="button"
                          onClick={resetSkillForm}
                          className="px-3 py-2 rounded-lg bg-white/5 text-xs text-gray-400 hover:text-white cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Table list */}
                <div className="md:col-span-7 glass-panel p-6 rounded-2xl border border-white/5">
                  <h3 className="font-display font-bold text-base text-white mb-6">Published Skills</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/5 text-gray-500 font-mono">
                          <th className="py-2.5">Name</th>
                          <th className="py-2.5">Category</th>
                          <th className="py-2.5 text-center">Level</th>
                          <th className="py-2.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {skills.map((skill) => (
                          <tr key={skill._id} className="text-gray-300">
                            <td className="py-3 font-semibold">{skill.name}</td>
                            <td className="py-3 text-cyber-secondary font-mono">{skill.category}</td>
                            <td className="py-3 text-center font-mono">{skill.proficiency}%</td>
                            <td className="py-3 text-right space-x-1">
                              <button
                                onClick={() => handleEditSkillClick(skill)}
                                className="p-1.5 rounded bg-white/5 hover:bg-cyber-primary/20 text-gray-400 hover:text-white cursor-pointer"
                              >
                                <Edit size={12} />
                              </button>
                              <button
                                onClick={() => handleDeleteSkill(skill._id)}
                                className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                              >
                                <Trash2 size={12} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Tab: INBOX */}
            {activeTab === 'inbox' && (
              <div className="glass-panel p-6 rounded-2xl border border-white/5">
                <h3 className="font-display font-bold text-base text-white mb-6">Recruiter Contact Inbox</h3>
                {messages.length === 0 ? (
                  <div className="text-center py-10 text-gray-500 font-mono text-xs">
                    Inbox is currently empty.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      <div
                        key={msg._id}
                        className="p-5 rounded-xl bg-[#0a0b12] border border-white/5 hover:border-cyber-primary/20 transition-all flex flex-col md:flex-row justify-between gap-4"
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-display font-bold text-sm text-white">{msg.name}</h4>
                            <span className="text-gray-600 text-xs">•</span>
                            <a href={`mailto:${msg.email}`} className="text-xs text-cyber-primary font-mono hover:underline">
                              {msg.email}
                            </a>
                            <span className="text-gray-600 text-xs">•</span>
                            <span className="text-[10px] text-gray-500 font-mono">
                              {new Date(msg.createdAt || msg.date).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-gray-300">
                            Subject: {msg.subject}
                          </p>
                          <div className="p-3 rounded bg-white/5 border border-white/5 text-xs text-gray-400 leading-relaxed font-mono whitespace-pre-wrap">
                            {msg.message}
                          </div>
                        </div>

                        <div className="shrink-0 flex items-start">
                          <button
                            onClick={() => handleDeleteMessage(msg._id)}
                            className="p-2 rounded bg-red-500/10 hover:bg-red-500/25 text-red-400 cursor-pointer flex items-center gap-1 text-[10px] font-mono"
                          >
                            <Trash2 size={12} />
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
