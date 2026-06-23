import mongoose from 'mongoose';

const toolSchema = new mongoose.Schema({
  toolName: {
    type: String,
    required: true,
    trim: true,
  },
  toolCategory: {
    type: String,
    required: true,
    trim: true,
  },
  toolImage: {
    type: String,
    required: true,
   
  },
  toolQuantity: {
    type: Number,
    // required: true,
    min: [0, 'Tool quantity cannot be negative'],
    validate: {
      validator: Number.isInteger,
      message: 'Tool quantity must be an integer',
    },
  },
});

const ToolModel = mongoose.model('Tool', toolSchema);

export default ToolModel;
