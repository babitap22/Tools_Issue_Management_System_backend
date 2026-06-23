// import AdminModel from '../Model/AdminModel';
import AdminModel from '../Model/AdminModel.js';
export const adminRegister = async (req, res) => {
  const { email, password } = req.body;
//   console.log(req.body.data)
  try {
   
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }
 
    const existingAdmin = await AdminModel.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: 'Admin with this email already exists.' });
    }


    const newAdmin = new AdminModel({
      email,
      password,
    });

   
    await newAdmin.save();


    res.status(201).json({
      message: 'Admin registered successfully.',
      adminId: newAdmin._id,
      email: newAdmin.email,
    });
  } catch (error) {
    console.error('Error during admin registration:', error.message);
    res.status(500).json({
      message: 'An unexpected error occurred. Please try again later.',
      error: error.message,
    });
  }
};




export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  try {
  
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }


    const admin = await AdminModel.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

      const isMatch = await admin.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

  
    res.status(200).json({
      message: 'Admin login successful.',
      adminId: admin._id,
      email: admin.email,
    });
  } catch (error) {
    console.error('Error during admin login:', error.message);
    res.status(500).json({
      message: 'An unexpected error occurred. Please try again later.',
      error: error.message,
    });
  }
};





