require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Default route for testing
app.get('/', (req, res) => {
  res.send('AI-Powered Eco Guardians API is running! 🌍🚀');
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/eco_guardians', {
    // useNewUrlParser and useUnifiedTopology are deprecated in newer mongoose versions but can be left out, handled automatically if omitted.
}).then(() => console.log('Connected to MongoDB 🌱'))
  .catch(err => console.error('MongoDB connection error:', err));

// Import User model
const User = require('./models/User');

// --- Endpoints ---

// POST /signup
app.post('/signup', async (req, res) => {
    try {
        const { name, age, email, password } = req.body;
        
        // Validation
        if (!name || !age || !email || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        
        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters' });
        }
        
        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'Email already registered. Please login.' });
        }
        
        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        // Create user
        const newUser = new User({
            name,
            age,
            email,
            password: hashedPassword
        });
        
        await newUser.save();
        
        res.status(201).json({ message: 'Guardian registered successfully! 🌱' });
    } catch (error) {
        console.error('Signup Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// POST /login
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }
        
        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }
        
        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid email or password' });
        }
        
        res.status(200).json({
            message: 'Login successful! 🚀',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age
            }
        });
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} 🌍🚀`);
});
