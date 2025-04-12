const express = require('express');
const cors = require('cors');
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./DatabaseSchema/UserSchema.js');
const Activity = require('./DatabaseSchema/ActivitySchema.js');
const SampleImage = require('./DatabaseSchema/SampleImageSchema.js');
const app = express();

const NODE_PORT = 2333;
const MONGO_PORT = 27017;

app.use(cors());

app.use(express.json({ limit: '50mb' }));  // Increase limit as needed
app.use(express.urlencoded({ limit: '50mb', extended: true }));  // Increase limit as needed

const storage = multer.memoryStorage();
const upload = multer({ 
    storage: storage,
    limits: {
      // Increase field size limit to 10 MB
      fieldSize: 10 * 1024 * 1024
    }
});

mongoose.connect(`mongodb://localhost:${MONGO_PORT}/Emo_Ai_DB`, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('Failed to connect to MongoDB', err);
});


console.log("Activity", Activity);

const secret = 'buzz_jwt_secret';

app.post('/api/process_image', upload.single('image'), async (req, res) => {
  const file = req.file;
  const data = req.body;

  if (!file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const formData = new FormData();
  formData.append('file', file.buffer, file.originalname);
  formData.append('mask_coordinates', data.mask_coordinates);
  formData.append('draw_coordinates', data.draw_coordinates);
  formData.append('canvas_size', data.canvas_size);
  formData.append('noise_type', data.noise_type);
  formData.append('noise_intensity', data.noise_intensity);

  try {
    const response = await axios.post('http://localhost:5100/process_image', formData, {
      headers: formData.getHeaders(),
    });

    res.json(response.data);
  } catch (error) {
    console.error('Error forwarding the request:', error.response ? error.response.data : error.message);
    res.status(500).json({ error: 'Error processing the image' });
  }
});


app.post('/api/register', async (req, res) => {
  const { firstName, lastName, username, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      firstName,
      lastName,
      username,
      email,
      password: hashedPassword
    });

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Error during registration:', error);
    res.status(500).json({ message: 'Error registering user' });
  }
});


app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: 'Invalid username or password' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid username or password' });
    }

    const token = jwt.sign({ id: user._id, username: user.username }, secret, { expiresIn: '8h' });

    res.status(200).json({ 
      token, 
      username: user.username,
      firstname: user.firstName,
      lastname: user.lastName,
      message: `Login successful, welcome ${user.firstName}! Redirecting...`, 
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ message: 'An unexpected error occurred.' });
  }
});


app.post('/api/retrieve_history', async (req, res) => {
    const { username, historySource, limit } = req.body;

    const query = historySource === 'all' ? { username: username } : { username: username, history_source: historySource };

    if (!username) {
        return res.status(400).json({ error: 'Username is required' });
    }

    try {
        const activities = await Activity.find(query).sort({ timestamp: -1 }).limit(limit || 5);

        res.status(200).json(activities);
        console.log(`Retrieved history for ${username}:`, activities);

    } catch (error) {
        console.error('Error retrieving history:', error);
        res.status(500).json({ message: 'Error retrieving history' });
    }
});


app.get('/api/fetch_sample_image/:imageId', async (req, res) => {
  const { imageId } = req.params; // Extract the imageId from the request parameters

  try {
    const sample = await SampleImage.findOne({ imageId });

    if (!sample) {
      return res.status(404).json({ message: 'Sample image not found' });
    }

    res.status(200).json(sample);
  } catch (error) {
    console.error('Error retrieving sample image:', error);
    res.status(500).json({ message: 'Error retrieving sample image' });
  }
});


app.get('/api/fetch_all_samples/:availableFor', async (req, res) => {
  try {
      const { availableFor } = req.params;

      // Fetch samples with the specified availableFor value, or all if "all" is specified
      const query = availableFor === "all" ? {} : { availableFor };
      const samples = await SampleImage.find(query);

      if (!samples || samples.length === 0) {
          return res.status(404).json({ message: 'No sample images found' });
      }

      res.status(200).json(samples);
  } catch (error) {
      console.error('Error retrieving sample images:', error);
      res.status(500).json({ message: 'Error retrieving sample images' });
  }
});


app.post('/api/insert_sample_image', async (req, res) => {
  const { imageUrl, imageId, availableFor } = req.body;

  if (!imageUrl || !imageId) {
    return res.status(400).json({ message: 'imageUrl and imageId are required' });
  }

  try {
    const newSample = new SampleImage({
      imageUrl,
      imageId,
      availableFor,
    });

    await newSample.save();
    res.status(201).json({ message: 'Sample image inserted successfully', sample: newSample });
  } catch (error) {
    console.error('Error inserting sample image:', error);
    res.status(500).json({ message: 'Error inserting sample image' });
  }
});

app.get('/api/hello', (req, res) => {
  res.send('Hey Yo!');
});

app.listen(NODE_PORT, '127.0.0.1', () => {
  console.log(`Server is running on port ${NODE_PORT}`);
});


app.post('/api/insert_history', async (req, res) => {
  // source: 'study_one' | 'study_two'
  const { username, input_image, annotated_image, gradcam, guided_gradcam, emo_pred, history_source } = req.body;

  if (!username || !input_image || !annotated_image || !gradcam || !guided_gradcam || !emo_pred || !history_source) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const newActivity = new Activity({
      username,
      input_image,
      annotated_image,
      gradcam,
      guided_gradcam,
      emo_pred,
      history_source
    });

    console.log(JSON.stringify({
      username,
      input_image,
      annotated_image,
      gradcam,
      guided_gradcam,
      emo_pred,
      history_source
    }));

    await newActivity.save();

    res.status(201).json({ message: 'Activity inserted successfully', activity: newActivity });
  } catch (error) {
    console.error('Error inserting activity:', error);
    res.status(500).json({ error: 'Error inserting activity' });
  }
});