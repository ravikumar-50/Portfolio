const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const User = require('../models/User');
const mockStore = require('../config/mockStore');

dotenv.config({ path: __dirname + '/../.env' });

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio';
    console.log(`Connecting to MongoDB for seeding at: ${mongoUri}`);
    
    await mongoose.connect(mongoUri);
    console.log('MongoDB connection active. Starting seed...');

    // 1. Seed Admin
    console.log('Seeding Admin account...');
    await User.deleteMany();
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);
    await User.create({
      username: 'admin',
      password: hashedPassword
    });
    console.log('✅ Admin account seeded. Username: admin, Password: ' + adminPassword);

    // 2. Seed Skills
    console.log('Seeding Skills...');
    await Skill.deleteMany();
    const skillsToSeed = mockStore.getSkills().map(({ _id, ...rest }) => rest);
    await Skill.insertMany(skillsToSeed);
    console.log(`✅ Seeded ${skillsToSeed.length} skills successfully.`);

    // 3. Seed Projects
    console.log('Seeding Projects...');
    await Project.deleteMany();
    const projectsToSeed = mockStore.getProjects().map(({ _id, ...rest }) => rest);
    await Project.insertMany(projectsToSeed);
    console.log(`✅ Seeded ${projectsToSeed.length} projects successfully.`);

    console.log('🎉 Database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database seeding failed:', error);
    process.exit(1);
  }
};

seedDB();
