import { User } from "../../models/index.js";

export const SignUpController = async (req, res) => {

    try {
        const { name, phone, email } = req.body;
    
        if(!name) {
            return res.status(400).json({
                message: "Name is requiured",
                status: false
            })
        }
        if(!phone) {
            return res.status(400).json({
                message: "Phone number is requiured",
                status: false
            })
        }
        if(!email) {
            return res.status(400).json({
                message: "Email is requiured",
                status: false
            })
        }
    
        const newUser = new User({
            name,
            phone,
            email
        })
        await newUser.save();
        
        return res.status(200).json({
            message: "New user created",
            status: true,
            data: newUser
        })
    } catch (error) {
        res.status(500).json({
            message: 'User not created',
            status: false,
            error
        })
    }

};