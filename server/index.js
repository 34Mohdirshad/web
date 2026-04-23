require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middlewares
app.use(helmet());
app.use(cors());

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Body Parser
app.use(express.json());

// Database Connection
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB connection error:', err));
} else {
  console.log('No MONGO_URI provided. Database will not be connected.');
}

// Contact Model
const Contact = require('./models/Contact');

// Routes
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, service, message } = req.body;
    
    // Validate
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please fill in all required fields' });
    }

    // Send email using FormSubmit Free API
    try {
      const emailResponse = await fetch('https://formsubmit.co/ajax/mohdirshadmi36542@gmail.com', {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: name,
            email: email,
            service: service,
            message: message,
            _subject: `New Contact Request from ${name}`
        })
      });
      
      if (emailResponse.ok) {
        console.log('Email successfully sent via FormSubmit to mohdirshadmi36542@gmail.com');
      } else {
        console.error('Email failed to send via FormSubmit');
      }
    } catch (emailError) {
      console.error('Failed to send email:', emailError);
    }

    // Save to DB if connected
    if (mongoose.connection.readyState === 1) {
      const newContact = new Contact({ name, email, service, message });
      await newContact.save();
      return res.status(201).json({ 
        success: true, 
        message: 'Message sent successfully! We will get back to you soon.' 
      });
    } else {
      // Mock success if no DB
      console.log('Mock Contact saved:', { name, email, service, message });
      return res.status(201).json({ 
        success: true, 
        message: 'Message sent successfully! We will get back to you soon.' 
      });
    }

  } catch (err) {
    console.error('Contact error:', err);
    res.status(500).json({ error: 'Server error. Please try again later.' });
  }
});

app.get('/', (req, res) => {
  res.send('Nexvion API is running...');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
