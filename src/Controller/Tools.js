import ToolModel from '../Model/Tools.js'; 

export const createTool = async (req, res) => {
  const { toolName, toolCategory, toolImage, toolQuantity } = req.body;

  try {
   
    if (!toolName || !toolCategory || !toolImage  ) {
      return res.status(400).json({ message: 'Tool name, category, and image are required.' });
    }

   
    const newTool = new ToolModel({ toolName, toolCategory, toolImage, toolQuantity });

   
    await newTool.save();

    res.status(201).json({
      message: 'Tool created successfully',
      tool: newTool,
    });
  } catch (error) {
    console.error('Error creating tool:', error.message);
    res.status(500).json({
      message: 'An error occurred while creating the tool.',
      error: error.message,
    });
  }
};





export const getAllTools = async (req, res) => {
  try {
  
    const tools = await ToolModel.find();

   
    if (!tools || tools.length === 0) {
      return res.status(404).json({ message: 'No tools found.' });
    }

    res.status(200).json({
      message: 'Tools retrieved successfully',
      tools,
    });
  } catch (error) {
    console.error('Error fetching tools:', error.message);
    res.status(500).json({
      message: 'An error occurred while fetching the tools.',
      error: error.message,
    });
  }
};
