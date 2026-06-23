import Mechanic from '../Model/MechanicReg.js'; // Correct import

// API to register a new mechanic
export const mechanicRegister = async (req, res) => {
  const { name, email, mobileNo, password, picture, level } = req.body;

  try {
    if (!name || !email || !mobileNo || !password || !level) {
      return res.status(400).json({ message: 'All fields are required: name, email, mobileNo, password, and level.' });
    }

    // Check if the mechanic already exists
    const existingMechanic = await Mechanic.findOne({ $or: [{ email }, { mobileNo }] });
    if (existingMechanic) {
      return res.status(400).json({ message: 'Mechanic with this email or mobile number already exists.' });
    }

    // Create a new mechanic document
    const newMechanic = new Mechanic({
      name,
      email,
      mobileNo,
      password,
      picture,
      level
    });

    // Save the document to the database
    await newMechanic.save();

    res.status(201).json({
      message: 'Mechanic registered successfully.',
      mechanicId: newMechanic._id,
      name: newMechanic.name,
      email: newMechanic.email,
      mobileNo: newMechanic.mobileNo,
      level: newMechanic.level
    });
  } catch (error) {
    console.error('Error during mechanic registration:', error.message);
    res.status(500).json({
      message: 'An unexpected error occurred. Please try again later.',
      error: error.message
    });
  }
};



export const loginMechanic = async (req, res) => {
  const { email, password } = req.body;

  try {

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const mechanic = await Mechanic.findOne({ email });
    if (!mechanic) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await mechanic.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    
    res.status(200).json({
      message: 'Mechanic login successful.',
      mechanicId: mechanic._id,
      name: mechanic.name,
      email: mechanic.email,
      level: mechanic.level,
    });
  } catch (error) {
    console.error('Error during mechanic login:', error.message);
    res.status(500).json({
      message: 'An unexpected error occurred. Please try again later.',
      error: error.message,
    });
  }
};



// API to get all mechanics
export const getAllMechanics = async (req, res) => {
  try {
    const mechanics = await Mechanic.find();
    res.status(200).json(mechanics);
  } catch (error) {
    console.error('Error fetching mechanics:', error.message);
    res.status(500).json({
      message: 'An unexpected error occurred while fetching mechanics.',
      error: error.message
    });
  }
};
