const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected for seeding...');

        const email = 'admin@growthnexus.ai';
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log('Admin user already exists.');
            process.exit();
        }

        const admin = await User.create({
            name: 'Super Admin',
            email: email,
            password: 'AdminPassword123!',
            role: 'admin',
        });

        if (admin) {
            console.log('Admin user created successfully!');
            console.log('Email: admin@growthnexus.ai');
            console.log('Password: AdminPassword123!');
        }

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedAdmin();
