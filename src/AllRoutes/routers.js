import { Router } from "express";
import { adminRegister, loginAdmin } from '../Controller/AdminController.js'; 
import { mechanicRegister, getAllMechanics, loginMechanic  } from '../Controller/MechanicReg.js';
import { createTool, getAllTools } from '../Controller/Tools.js';
import authenticateAdmin from "../Middleware/auth.js"; 
// import upload from "../Middleware/multer.auth.js"; 


const router = Router();

router.post('/loginadmin', loginAdmin);
router.post('/adminregister', adminRegister);
router.post('/mechanicreg', mechanicRegister);
router.post('/loginmechanic', loginMechanic );
router.get('/getAllMechanics', getAllMechanics);
router.post('/createTool', createTool);
router.get('/getAllTools', getAllTools);

export default router;
