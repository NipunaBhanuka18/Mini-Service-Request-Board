const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const JobRequest = require('../models/JobRequest');
const connectDB = require('../config/db');

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await JobRequest.deleteMany();
    await User.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
    });

    const sampleJobs = [
      {
        title: 'Leaky Faucet in Kitchen',
        description: 'The kitchen sink faucet has been dripping continuously for the last two days. Needs washer replacement or a new tap.',
        category: 'Plumbing',
        location: 'No 45, Galle Road, Colombo 03',
        contactName: 'Nimal Perera',
        contactEmail: 'nimal.p@example.lk',
        status: 'Open',
      },
      {
        title: 'Main Breaker Tripping',
        description: 'The main electrical breaker trips every time we turn on the AC in the living room.',
        category: 'Electrical',
        location: '12 Temple Road, Kandy',
        contactName: 'Kasun Silva',
        contactEmail: 'kasun.silva@example.lk',
        status: 'In Progress',
      },
      {
        title: 'Exterior Wall Painting',
        description: 'Need the front exterior wall painted before the upcoming avurudu season. Looking for weather-shield paint application.',
        category: 'Painting',
        location: '78/2 Negombo Road, Gampaha',
        contactName: 'Chaminda Bandara',
        contactEmail: 'chaminda.b@example.lk',
        status: 'Open',
      },
      {
        title: 'Custom TV Console Cabinet',
        description: 'Looking to build a custom mahogany wooden TV console for the living area.',
        category: 'Joinery',
        location: 'No 15, Richmond Hill, Galle',
        contactName: 'Dinesh Kumara',
        contactEmail: 'dinesh.k@example.lk',
        status: 'Closed',
      },
      {
        title: 'Water Pipe Burst in Bathroom',
        description: 'A pipe burst under the bathroom sink causing a minor flood. Need immediate assistance.',
        category: 'Plumbing',
        location: 'Level 4, Orion City, Colombo 09',
        contactName: 'Nuwan Fernando',
        contactEmail: 'nuwan.f@example.lk',
        status: 'Open',
      }
    ];

    await JobRequest.insertMany(sampleJobs);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

importData();
